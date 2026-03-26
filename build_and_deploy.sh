#!/usr/bin/env bash
set -euo pipefail

APP_NAME="docs"
K8S_NAMESPACE="docs"
DOCKER_REPOSITORY="brunomassaini"
IMAGE_NAME="${DOCKER_REPOSITORY}/${APP_NAME}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
FULL_IMAGE="$IMAGE_NAME:$IMAGE_TAG"
DOCKER_PLATFORMS="${DOCKER_PLATFORMS:-linux/amd64,linux/arm64}"

docker buildx build \
  --platform "$DOCKER_PLATFORMS" \
  -t "$FULL_IMAGE" \
  --push \
  .

kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/
kubectl rollout restart -n "$K8S_NAMESPACE" deployment/"$APP_NAME"
kubectl rollout status -n "$K8S_NAMESPACE" deployment/"$APP_NAME"
