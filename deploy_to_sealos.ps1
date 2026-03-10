# Usage:
# 1. Make sure you have kubectl installed and configured with your Sealos kubeconfig.
# 2. Run this script in PowerShell.

# Apply configurations
kubectl apply -f k8s/config.yaml

# Apply deployment and PVC
kubectl apply -f k8s/deployment.yaml

# Wait for pod to be ready
Write-Host "Waiting for pod to be ready..."
Start-Sleep -Seconds 10
$podName = $(kubectl get pods -l app=hubei-web -o jsonpath="{.items[0].metadata.name}")
while (-not $podName) {
    Start-Sleep -Seconds 2
    $podName = $(kubectl get pods -l app=hubei-web -o jsonpath="{.items[0].metadata.name}")
}
kubectl wait --for=condition=ready pod/$podName --timeout=60s

# Copy files to the PVC inside the pod
Write-Host "Uploading application files to pod $podName..."
# Note: We copy to a temp directory first because the target directory has mounts
# Actually, since /usr/share/nginx/html is a mount point, we can copy into it directly, 
# BUT config.js is mounted as a file, so we should skip overwriting it.
# kubectl cp doesn't support exclude, so we copy everything except config.js from dist.

# Ensure dist exists
if (-not (Test-Path "dist")) {
    Write-Host "Error: 'dist' folder not found. Please run 'npm run build' first."
    exit 1
}

# Copy contents of dist to the pod
# We use a loop to copy files to avoid overwriting the mounted config.js if it exists in dist (which it shouldn't if we clean build, but let's be safe)
# Actually, dist/config.js doesn't exist in our build artifact (it's in public/config.js which is copied to dist).
# We should REMOVE config.js from dist before copying if it exists, to avoid error.
if (Test-Path "dist/config.js") {
    Remove-Item "dist/config.js"
}

kubectl cp dist/ $podName:/usr/share/nginx/html/

Write-Host "Deployment complete! Application files uploaded."
Write-Host "You can now access your service via the Ingress or NodePort you configured."
