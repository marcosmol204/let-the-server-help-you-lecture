#!/bin/sh

set -e

# Build and run react-express
cd 0-react-express
echo "Building react-express..."
docker build -t react-express .
echo "Running react-express on port 3000..."
docker run -d --rm -p 3000:3000 --name react-express-app react-express
cd ..

# Build and run react-express-pug
cd 1-react-express-pug
echo "Building react-express-pug..."
docker build -t react-express-pug .
echo "Running react-express-pug on port 3001..."
docker run -d --rm -p 3001:3001 --name react-express-pug-app react-express-pug
cd ..

# Build and run react-express-pug-one-request
cd 2-react-express-pug-one-request
echo "Building react-express-pug-one-request..."
docker build -t react-express-pug-one-request .
echo "Running react-express-pug-one-request on port 3002..."
docker run -d --rm -p 3002:3002 --name react-express-pug-one-request-app react-express-pug-one-request
cd ..

# Build and run express-pug
cd 3-express-pug
echo "Building express-pug..."
docker build -t express-pug .
echo "Running express-pug on port 3003..."
docker run -d --rm -p 3003:3003 --name express-pug-app express-pug
cd ..

echo "All containers are running."
