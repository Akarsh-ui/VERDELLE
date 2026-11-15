import { PrismaClient, Role, SunlightRequirement, MaintenanceDifficulty, PlantSize } from "@prisma/client";
import bcrypt from "bcryptjs";
import { PLANTS_DATA, CATEGORIES_DATA } from "../src/lib/data/plants-data";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting VERDÉLLE Database Seeding...");

  // 1. Clean existing records in reverse dependency order
  await prisma.careLog.deleteMany();
  await prisma.careTask.deleteMany();
  await prisma.plantCollection.deleteMany();
  await prisma.review.deleteMany();
  await prisma.orderStatusHistory.deleteMany();
  await prisma.shipment.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.address.deleteMany();
  await prisma.plantCareGuide.deleteMany();
  await prisma.plantImage.deleteMany();
  await prisma.plant.deleteMany();
  await prisma.category.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  console.log("Cleared existing database records.");

  // 2. Hash common seed password
  const passwordHash = await bcrypt.hash("Verdelle@2025", 10);

  // 3. Create Users (Admin, Staff, Customer)
  const adminUser = await prisma.user.create({
    data: {
      name: "Victoria Laurent",
      email: "admin@verdelle.botanical",
      passwordHash,
      role: Role.ADMIN,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    },
  });

  const staffUser = await prisma.user.create({
    data: {
      name: "Julian Brooks",
      email: "staff@verdelle.botanical",
      passwordHash,
      role: Role.STAFF,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    },
  });

  const customerUser = await prisma.user.create({
    data: {
      name: "Siddharth Verma",
      email: "customer@verdelle.botanical",
      passwordHash,
      role: Role.CUSTOMER,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    },
  });

  console.log("Created Admin, Staff, and Customer users.");

  // 4. Create Customer Address
  const customerAddress = await prisma.address.create({
    data: {
      userId: customerUser.id,
      fullName: "Siddharth Verma",
      phone: "+91 98765 43210",
      street: "42 Indiranagar 100ft Road",
      apartment: "Penthouse 4B, Emerald Palms",
      city: "Bangalore",
      state: "Karnataka",
      postalCode: "560038",
      country: "India",
      isDefault: true,
    },
  });

  // 5. Seed Categories
  const categoryMap = new Map<string, string>();
  for (const cat of CATEGORIES_DATA) {
    const createdCat = await prisma.category.create({
      data: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        image: cat.image,
      },
    });
    categoryMap.set(cat.slug, createdCat.id);
  }
  console.log(`Created ${CATEGORIES_DATA.length} botanical categories.`);

  // 6. Seed Plants & Care Guides
  for (const p of PLANTS_DATA) {
    const categoryId = categoryMap.get(p.categorySlug) || Array.from(categoryMap.values())[0];

    const createdPlant = await prisma.plant.create({
      data: {
        name: p.name,
        botanicalName: p.botanicalName,
        slug: p.slug,
        description: p.description,
        price: p.price,
        discountPrice: p.discountPrice,
        stock: p.stock,
        sku: p.sku,
        sunlight: p.sunlight as SunlightRequirement,
        difficulty: p.difficulty as MaintenanceDifficulty,
        isPetFriendly: p.isPetFriendly,
        isAirPurifying: p.isAirPurifying,
        size: p.size as PlantSize,
        heightCm: p.heightCm,
        potDiameterCm: p.potDiameterCm,
        has3DModel: p.has3DModel,
        modelType: p.modelType,
        isFeatured: p.isFeatured,
        isBestSeller: p.isBestSeller,
        categoryId,
        rating: p.rating,
        reviewsCount: p.reviewsCount,
        suitablePlacements: p.suitablePlacements,
        images: {
          create: p.images.map((img) => ({
            url: img.url,
            altText: img.altText,
            isPrimary: img.isPrimary,
            order: img.order,
          })),
        },
        careGuide: {
          create: {
            sunlightText: p.careGuide.sunlightText,
            wateringFrequencyDays: p.careGuide.wateringFrequencyDays,
            wateringInstructions: p.careGuide.wateringInstructions,
            fertilizingFrequencyWeeks: p.careGuide.fertilizingFrequencyWeeks,
            fertilizingInstructions: p.careGuide.fertilizingInstructions,
            soilType: p.careGuide.soilType,
            temperatureRange: p.careGuide.temperatureRange,
            humidityRequirements: p.careGuide.humidityRequirements,
            toxicityInfo: p.careGuide.toxicityInfo,
            repottingFrequencyMonths: p.careGuide.repottingFrequencyMonths,
            commonProblems: p.careGuide.commonProblems,
          },
        },
      },
    });

    // Create a sample review on featured plants
    if (p.isFeatured) {
      await prisma.review.create({
        data: {
          plantId: createdPlant.id,
          userId: customerUser.id,
          rating: 5,
          comment: `Absolutely in love with my ${p.name}! Arrived in impeccable health and has already produced two vigorous new leaves.`,
        },
      });
    }
  }

  console.log(`Seeded ${PLANTS_DATA.length} plants with botanical care guides.`);

  // 7. Seed Sample Plant Collection & Care Tasks for Customer ("My Verdélle Garden")
  const firstPlant = await prisma.plant.findFirst({ where: { slug: "monstera-deliciosa" } });
  const secondPlant = await prisma.plant.findFirst({ where: { slug: "snake-plant-laurentii" } });

  if (firstPlant) {
    const col1 = await prisma.plantCollection.create({
      data: {
        userId: customerUser.id,
        plantId: firstPlant.id,
        nickname: "Monty",
        location: "Living Room Window",
        healthStatus: "THRIVING",
        lastWateredDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        notes: "Grown 5cm since placement in east-facing window. Misting weekly.",
      },
    });

    await prisma.careTask.createMany({
      data: [
        {
          collectionId: col1.id,
          type: "WATER",
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          isCompleted: false,
          notes: "Check top 2 inches before deep drenching.",
        },
        {
          collectionId: col1.id,
          type: "FERTILIZE",
          dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
          isCompleted: false,
          notes: "Half-strength organic seaweed fertilizer.",
        },
      ],
    });
  }

  if (secondPlant) {
    const col2 = await prisma.plantCollection.create({
      data: {
        userId: customerUser.id,
        plantId: secondPlant.id,
        nickname: "Viper",
        location: "Bedroom Corner",
        healthStatus: "HEALTHY",
        lastWateredDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        notes: "Very resilient. Thriving in ambient morning light.",
      },
    });

    await prisma.careTask.create({
      data: {
        collectionId: col2.id,
        type: "WATER",
        dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        isCompleted: false,
        notes: "Allow soil to completely dry out.",
      },
    });
  }

  console.log("Seeded customer garden and care tasks.");

  // 8. Seed Sample Order
  if (firstPlant && secondPlant) {
    const order = await prisma.order.create({
      data: {
        orderNumber: "VDL-ORD-1001",
        userId: customerUser.id,
        status: "DELIVERED",
        subtotal: 2498,
        shippingFee: 0,
        tax: 125,
        total: 2623,
        deliveryOption: "STANDARD",
        addressId: customerAddress.id,
        items: {
          create: [
            {
              plantId: firstPlant.id,
              plantName: firstPlant.name,
              plantPrice: firstPlant.discountPrice || firstPlant.price,
              quantity: 1,
              subtotal: firstPlant.discountPrice || firstPlant.price,
            },
            {
              plantId: secondPlant.id,
              plantName: secondPlant.name,
              plantPrice: secondPlant.discountPrice || secondPlant.price,
              quantity: 1,
              subtotal: secondPlant.discountPrice || secondPlant.price,
            },
          ],
        },
        payment: {
          create: {
            razorpayOrderId: "order_mock_test_1001",
            razorpayPaymentId: "pay_mock_test_1001",
            amount: 2623,
            currency: "INR",
            status: "PAID",
            paymentMethod: "UPI / Netbanking",
          },
        },
        shipment: {
          create: {
            trackingNumber: "VDL-TRK-8829104",
            carrier: "Verdélle Botanical Express",
            estimatedDelivery: new Date(),
            status: "DELIVERED",
            statusEventsJson: JSON.stringify([
              { time: "2025-05-10 10:00 AM", status: "LABEL_CREATED", description: "Order confirmed & botanically crated." },
              { time: "2025-05-11 02:30 PM", status: "IN_TRANSIT", description: "Departed Verdélle Nursery Hub, Bangalore." },
              { time: "2025-05-12 09:15 AM", status: "OUT_FOR_DELIVERY", description: "Out for climate-controlled local delivery." },
              { time: "2025-05-12 01:45 PM", status: "DELIVERED", description: "Delivered to recipient with care inspection." },
            ]),
          },
        },
        statusHistory: {
          create: [
            { status: "PENDING", note: "Order placed by customer" },
            { status: "CONFIRMED", note: "Payment verified via Razorpay" },
            { status: "PROCESSING", note: "Carefully packaged with moisture preservation" },
            { status: "SHIPPED", note: "Dispatched with tracking VDL-TRK-8829104" },
            { status: "DELIVERED", note: "Successfully handed over" },
          ],
        },
      },
    });

    console.log(`Created sample completed order ${order.orderNumber}.`);
  }

  console.log("✨ VERDÉLLE Database Seeding Completed Successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

