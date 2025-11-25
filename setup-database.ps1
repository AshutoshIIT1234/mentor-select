# Database Setup Script for Windows PowerShell

Write-Host "Setting up Neon Database..." -ForegroundColor Cyan
Write-Host ""

# Step 1: Initialize Database Tables
Write-Host "Step 1: Initializing database tables..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/init-db" -Method POST -UseBasicParsing
    $result = $response.Content | ConvertFrom-Json
    Write-Host "Success: $($result.message)" -ForegroundColor Green
    Write-Host "Tables created: $($result.tables -join ', ')" -ForegroundColor Gray
} catch {
    Write-Host "Error initializing database:" -ForegroundColor Red
    Write-Host "$($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Make sure:" -ForegroundColor Yellow
    Write-Host "1. Your server is running (npm run dev)" -ForegroundColor Gray
    Write-Host "2. DATABASE_URL in .env.local is correct" -ForegroundColor Gray
    Write-Host "3. Your Neon database is accessible" -ForegroundColor Gray
    exit 1
}

Write-Host ""

# Step 2: Seed Chapters
Write-Host "Step 2: Seeding chapters..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/seed-chapters" -Method POST -UseBasicParsing
    $result = $response.Content | ConvertFrom-Json
    Write-Host "Success: $($result.message)" -ForegroundColor Green
    Write-Host "Chapters seeded: $($result.count)" -ForegroundColor Gray
} catch {
    Write-Host "Error seeding chapters:" -ForegroundColor Red
    Write-Host "$($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Step 3: Verify
Write-Host "Step 3: Verifying setup..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/stats" -Method GET -UseBasicParsing
    $stats = $response.Content | ConvertFrom-Json
    Write-Host "Database is ready!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Statistics:" -ForegroundColor Cyan
    Write-Host "Total Chapters: $($stats.totalChapters)" -ForegroundColor Gray
    Write-Host "Available: $($stats.availableChapters)" -ForegroundColor Gray
    Write-Host "Assigned: $($stats.assignedChapters)" -ForegroundColor Gray
    Write-Host "Total Mentors: $($stats.totalMentors)" -ForegroundColor Gray
} catch {
    Write-Host "Warning: Could not fetch stats" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Visit http://localhost:3000" -ForegroundColor Gray
Write-Host "2. Fill the registration form" -ForegroundColor Gray
Write-Host "3. Select chapters" -ForegroundColor Gray
Write-Host ""
