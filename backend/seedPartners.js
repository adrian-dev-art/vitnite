import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Partner from './models/Partner.js';
import connectDB from './config/db.js';

dotenv.config();

const partners = [
    // Gyms in Bandung
    {
        name: "Fitness First Bandung",
        type: "gym",
        address: "Paris Van Java Mall, Jl. Sukajadi No.137-139, Bandung",
        location: { type: "Point", coordinates: [107.5937, -6.8951] },
        reward: "20% OFF Monthly Membership"
    },
    {
        name: "Gold's Gym Bandung",
        type: "gym",
        address: "Jl. Cihampelas No.160, Bandung",
        location: { type: "Point", coordinates: [107.6033, -6.8998] },
        reward: "Free 1 Week Trial"
    },
    {
        name: "Celebrity Fitness BIP",
        type: "gym",
        address: "Bandung Indah Plaza, Jl. Merdeka No.56, Bandung",
        location: { type: "Point", coordinates: [107.6191, -6.9175] },
        reward: "15% OFF Annual Pass"
    },
    {
        name: "FIT HUB Bandung",
        type: "gym",
        address: "Jl. Buah Batu No.212, Bandung",
        location: { type: "Point", coordinates: [107.6324, -6.9432] },
        reward: "Free Personal Training Session"
    },

    // Healthy Food Spots
    {
        name: "Burgreens Bandung",
        type: "food",
        address: "Jl. Cipaganti No.62, Bandung",
        location: { type: "Point", coordinates: [107.6098, -6.8987] },
        reward: "Rp 25.000 Voucher"
    },
    {
        name: "SaladStop! Bandung",
        type: "food",
        address: "Trans Studio Mall, Jl. Gatot Subroto No.289, Bandung",
        location: { type: "Point", coordinates: [107.6372, -6.9275] },
        reward: "Free Drink with Any Salad"
    },
    {
        name: "Grain Traders",
        type: "food",
        address: "Jl. Riau No.44, Bandung",
        location: { type: "Point", coordinates: [107.6189, -6.9147] },
        reward: "10% OFF Healthy Bowls"
    },
    {
        name: "Nalu Bowl Bandung",
        type: "food",
        address: "Jl. Progo No.9, Bandung",
        location: { type: "Point", coordinates: [107.6156, -6.9088] },
        reward: "Free Smoothie Topping"
    },

    // Coffee Shops
    {
        name: "Kopi Kenangan Bandung",
        type: "coffee",
        address: "Jl. Dago No.78, Bandung",
        location: { type: "Point", coordinates: [107.6145, -6.8876] },
        reward: "Buy 1 Get 1 Free"
    },
    {
        name: "Tanamera Coffee",
        type: "coffee",
        address: "Jl. Braga No.82, Bandung",
        location: { type: "Point", coordinates: [107.6099, -6.9215] },
        reward: "Free Pastry with Coffee"
    },
    {
        name: "Starbucks Dago",
        type: "coffee",
        address: "Jl. Ir. H. Juanda No.371, Bandung",
        location: { type: "Point", coordinates: [107.6189, -6.8654] },
        reward: "20% OFF Any Beverage"
    },
    {
        name: "Kopi Tuku Bandung",
        type: "coffee",
        address: "Jl. Pasir Kaliki No.25-27, Bandung",
        location: { type: "Point", coordinates: [107.6034, -6.9147] },
        reward: "Free Upsize"
    }
];

const seedPartners = async () => {
    try {
        await connectDB();
        await Partner.deleteMany();
        await Partner.insertMany(partners);
        console.log('✅ Partners Seeded!');
        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

seedPartners();
