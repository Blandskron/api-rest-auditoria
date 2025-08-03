#!/bin/bash

# Variables
IMAGE_NAME="blandskron/api-auditoria"
TAG="latest"

# Build
echo "🚀 Construyendo imagen Docker..."
docker build -t $IMAGE_NAME:$TAG .

# Login (opcional si ya estás logueado)
echo "🔐 Logueando en Docker Hub..."
docker login

# Push
echo "📦 Pusheando imagen a Docker Hub..."
docker push $IMAGE_NAME:$TAG

echo "✅ Imagen publicada como $IMAGE_NAME:$TAG"
