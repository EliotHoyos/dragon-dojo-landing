#!/bin/bash

echo "==================================="
echo "Testing Dragon Dojo API Integration"
echo "==================================="
echo ""

echo "1. Testing Backend API..."
curl -s http://localhost:8080/api/instructors | head -20
echo ""
echo ""

echo "2. Backend Status:"
if curl -s http://localhost:8080/api/instructors > /dev/null 2>&1; then
    echo "✓ Backend is running on port 8080"
else
    echo "✗ Backend is NOT running on port 8080"
fi
echo ""

echo "3. Frontend Status:"
if curl -s http://localhost:57539 > /dev/null 2>&1; then
    echo "✓ Frontend is running"
else
    echo "✗ Frontend is NOT running"
fi
echo ""

echo "==================================="
echo "Next Steps:"
echo "1. Restart the backend (Spring Boot)"
echo "2. Refresh the browser at http://localhost:57539"
echo "3. Click on TRAINERS section"
echo "4. You should see: ELIOT FRANCOIS HOYOS RAMIREZ"
echo "==================================="
