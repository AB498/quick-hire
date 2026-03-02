import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import job_model from '../_src/model/JobModel.js';
import user_model from '../_src/model/UserModel.js';
import db_connect from '../_src/utility/dbConnect.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from root directory
dotenv.config({ path: path.join(__dirname, '../../.env') });

const featured_jobs = [
    {
        title: "Email Marketing",
        company: "Revolut",
        location: "Madrid, Spain",
        category: "Marketing",
        description: "Revolut is looking for Email Marketing to help team maximize impact through targeted campaigns and data-driven insights.",
    },
    {
        title: "Brand Designer",
        company: "Dropbox",
        location: "San Francisco, US",
        category: "Design",
        description: "Dropbox is looking for Brand Designer to help the team translate our values into stunning visual experiences.",
    },
    {
        title: "Email Marketing",
        company: "Pitch",
        location: "Berlin, Germany",
        category: "Marketing",
        description: "Pitch is looking for Customer Manager to join marketing team to lead outreach and brand engagement efforts.",
    },
    {
        title: "Visual Designer",
        company: "Blinkist",
        location: "Granada, Spain",
        category: "Design",
        description: "Blinkist is looking for Visual Designer to help team design meaningful graphics for mobile and web platforms.",
    },
    {
        title: "Product Designer",
        company: "ClassPass",
        location: "Manchester, UK",
        category: "Design",
        description: "ClassPass is looking for Product Designer to help us build a more intuitive and inclusive fitness ecosystem.",
    },
    {
        title: "Lead Designer",
        company: "Canva",
        location: "Ontario, Canada",
        category: "Design",
        description: "Canva is looking for Lead Engineer to help develop new features for our millions of daily active users.",
    },
    {
        title: "Brand Strategist",
        company: "GoDaddy",
        location: "Marseille, France",
        category: "Marketing",
        description: "GoDaddy is looking for Brand Strategist to join the team and shape the voice of digital entrepreneurship.",
    },
    {
        title: "Data Analyst",
        company: "Twitter",
        location: "San Diego, US",
        category: "Technology",
        description: "Twitter is looking for Data Analyst to help team desgin and implement data solutions for global scale.",
    },
];

const latest_jobs = [
    {
        title: "Social Media Assistant",
        company: "Nomad",
        location: "Paris, France",
        category: "Marketing",
        description: "Nomad is seeking a Social Media Assistant to manage our online community and create engaging content platforms.",
    },
    {
        title: "Brand Designer",
        company: "Dropbox",
        location: "San Francisco, USA",
        category: "Design",
        description: "Dropbox needs a talented Brand Designer to maintain and evolve our visual identity across all touchpoints.",
    },
    {
        title: "Interactive Developer",
        company: "Terraform",
        location: "Hamburg, Germany",
        category: "Technology",
        description: "Terraform is looking for an Interactive Developer to build immersive web experiences using cutting-edge technologies.",
    },
    {
        title: "HR Manager",
        company: "Packer",
        location: "Lucern, Switzerland",
        category: "HR",
        description: "Packer is searching for an experienced HR Manager to oversee our talent acquisition and employee relations programs.",
    },
    {
        title: "Social Media Assistant",
        company: "Netlify",
        location: "Paris, France",
        category: "Marketing",
        description: "Netlify is looking for a Social Media Assistant to grow our developer community and share product updates.",
    },
    {
        title: "Brand Designer",
        company: "Maze",
        location: "San Francisco, USA",
        category: "Design",
        description: "Maze is looking for a Brand Designer to create visually compelling marketing materials and brand assets.",
    },
    {
        title: "Interactive Developer",
        company: "Udacity",
        location: "Hamburg, Germany",
        category: "Technology",
        description: "Udacity is seeking an Interactive Developer to create engaging learning experiences for students worldwide.",
    },
    {
        title: "HR Manager",
        company: "Webflow",
        location: "Lucern, Switzerland",
        category: "HR",
        description: "Webflow is looking for an HR Manager to help scale our team and maintain our unique company culture.",
    },
];

const admin_user = {
    name: "Admin",
    email: "admin@gmail.com",
    password: "password123",
    role: "admin"
};

const seed_database = async () => {
    try {
        await db_connect();
        console.log("Connected to database for seeding.");

        // Clear and Seed Jobs
        await job_model.deleteMany({});
        await job_model.insertMany([...featured_jobs, ...latest_jobs]);
        console.log(`Successfully seeded ${featured_jobs.length + latest_jobs.length} jobs.`);

        // Force Clear Users and Drop Hidden Indexes
        try {
            await mongoose.connection.db.collection('users').dropIndexes();
            console.log("Dropped existing users indexes.");
        } catch (e) {
            console.log("No users indexes to drop.");
        }

        await user_model.deleteMany({});
        await user_model.create(admin_user);
        console.log(`Successfully seeded admin: ${admin_user.email}`);

        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seed_database();
