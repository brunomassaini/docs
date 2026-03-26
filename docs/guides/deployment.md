---
sidebar_position: 3
---

# Deployment

## Building for Production

```bash
npm run build
```

The static output is placed in the `build/` directory.

## Docker

A multi-stage `Dockerfile` is included in this project. It builds the static site and serves it with Nginx.

```bash
# Build and push a multi-arch image to Docker Hub
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t brunomassaini/docs:latest \
  --push \
  .

# Pull and run the published image
docker pull brunomassaini/docs:latest
docker run -p 80:80 brunomassaini/docs:latest
```

Or use Docker Compose:

```bash
docker compose pull
docker compose up -d
```

## Kubernetes

Kubernetes manifests are in the `k8s/` directory. Each resource is in its own file:

| File | Resource |
|------|----------|
| `deployment.yaml` | Deployment |
| `service.yaml` | Service (ClusterIP) |
| `ingress.yaml` | Ingress |
| `configmap.yaml` | ConfigMap (Nginx config) |
| `hpa.yaml` | HorizontalPodAutoscaler |

Apply all resources:

```bash
kubectl apply -f k8s/
```

Or apply them individually:

```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
kubectl apply -f k8s/hpa.yaml
```

## GitHub Pages

```bash
npm run deploy
```

Make sure `organizationName` and `projectName` are set correctly in `docusaurus.config.js`.

## Netlify / Vercel

Both platforms support Docusaurus out of the box. Set the build command to `npm run build` and the publish directory to `build`.
