#!/bin/bash

# Database Setup Script for Mac/Linux

echo "🚀 Setting up Neon Database..."
echo ""

# Step 1: Initialize Database Tables
echo "Step 1: Initializing database tables..."
response=$(curl -s -X POST http://localhost:3000/api/init-db)
if [ $? -eq 0 ]; then
    echo "✅ Success: Database tables initialized"
    echo "$response" | grep -o '"tables":\[[^]]*\]'
else
    echo "❌ Error initializing database"
    echo "💡 Make sure:"
    echo "   1. Your server is running (npm run dev)"
    echo "   2. DATABASE_URL in .env.local is correct"
    echo "   3. Your Neon database is accessible"
    exit 1
fi

echo ""

# Step 2: Seed Chapters
echo "Step 2: Seeding chapters..."
response=$(curl -s -X POST http://localhost:3000/api/seed-chapters)
if [ $? -eq 0 ]; then
    echo "✅ Success: Chapters seeded"
    echo "$response"
else
    echo "❌ Error seeding chapters"
    exit 1
fi

echo ""

# Step 3: Verify
echo "Step 3: Verifying setup..."
stats=$(curl -s http://localhost:3000/api/stats)
if [ $? -eq 0 ]; then
    echo "✅ Database is ready!"
    echo ""
    echo "📊 Statistics:"
    echo "$stats" | grep -o '"totalChapters":[0-9]*'
    echo "$stats" | grep -o '"availableChapters":[0-9]*'
    echo "$stats" | grep -o '"totalMentors":[0-9]*'
else
    echo "⚠️  Warning: Could not fetch stats"
fi

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Visit http://localhost:3000"
echo "2. Fill the registration form"
echo "3. Select chapters (they should now appear!)"
echo ""
