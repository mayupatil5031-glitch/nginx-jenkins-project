# Mayur IT Portfolio – Nginx + Jenkins + Kubernetes CI/CD Project

**Project Owner:** Mayur Patil  
**Project Type:** DevOps / CI-CD / Containerization / Kubernetes Deployment  
**Operating System:** CentOS Stream 10  
**Project Date:** December 2026

---

## 1. Project Overview

The objective of this project is to create and deploy a professional IT portfolio website using HTML, CSS and JavaScript.

The website is hosted using Nginx inside a container and deployed on a Kubernetes cluster.

GitHub is used for source code management, Jenkins for build automation, Podman for container management, and Kubernetes for application deployment.

### Project Architecture

Developer → GitHub → Jenkins → Podman → Container Image → Kubernetes → Nginx → Web Browser

### Technologies Used

| Technology | Purpose |
|---|---|
| CentOS Stream 10 | Operating system |
| VirtualBox | Virtual machine environment |
| HTML | Website structure |
| CSS | Website styling |
| JavaScript | Website functionality |
| Git / GitHub | Source code management |
| Jenkins | Build automation |
| Podman | Container image and container management |
| Nginx | Web server |
| Kubernetes | Container orchestration |
| Flannel | Kubernetes pod networking |
| Prometheus | Monitoring |
| Grafana | Monitoring dashboards |

---

## 2. Infrastructure Setup

Created two CentOS Stream 10 virtual machines using VirtualBox.

### Kubernetes Master Node

- Hostname: k8s-master
- IP Address: 10.51.25.29
- Role: Control Plane
- RAM: Approximately 6 GB
- CPU: 2
- Kubernetes Version: v1.35.11
- Container Runtime: containerd 2.4.2

### Kubernetes Worker Node

- Hostname: k8s-worker1
- IP Address: 10.51.25.164
- Role: Worker Node
- Kubernetes Version: v1.35.11
- Container Runtime: containerd 2.4.2

### Verify Network Connectivity

Run on the master:

```bash
ping -c 4 10.51.25.164
```

Verify node status:

```bash
kubectl get nodes -o wide
```

Expected result:

Both nodes should display `Ready`.

---

## 3. Kubernetes Cluster Configuration

Kubernetes was installed using kubeadm.

The following components were configured:

- kubeadm
- kubelet
- kubectl
- containerd
- Flannel CNI networking

### Verify Kubernetes

```bash
kubectl get nodes
kubectl get pods -A
```

### Configure KUBECONFIG

On the master node:

```bash
export KUBECONFIG=/etc/kubernetes/admin.conf
```

To make the setting persistent for root:

```bash
echo 'export KUBECONFIG=/etc/kubernetes/admin.conf' >> ~/.bashrc

source ~/.bashrc
```

### Verify Flannel Networking

```bash
kubectl get pods -n kube-system
```

Check that Flannel pods are running on both nodes.

---

## 4. Install and Configure Jenkins

Jenkins was installed on the Kubernetes master server.

**Jenkins URL:**

http://10.51.25.29:8080

### Verify Jenkins Service

```bash
systemctl status jenkins
```

Check Java:

```bash
java -version
```

### Jenkins Details

- Jenkins Version: 2.580.3
- Java Version: OpenJDK 21
- Service: jenkins
- Port: 8080

### Access Jenkins

Open the following URL in a browser:

http://10.51.25.29:8080

Complete the initial Jenkins setup and install the required plugins.

---

## 5. Create the IT Portfolio Website

Created a professional IT portfolio website using HTML, CSS and JavaScript.

### Project Directory

```bash
/opt/nginx-jenkins-project
```

### Website Files

```text
nginx-jenkins-project/
│
├── index.html
├── style.css
├── script.js
└── Dockerfile
```

### index.html

Contains the website structure and portfolio information.

Website content includes:

- Mayur Patil
- IT Engineer & Aspiring DevOps Professional
- IT Infrastructure
- Linux
- Windows Server
- Networking
- Cloud Technologies
- Automation
- Kubernetes
- Professional certifications

### style.css

Contains the website design, layout, colors, fonts and responsive styling.

### script.js

Contains JavaScript functionality and interactive website elements.

### Dockerfile

Used to create an Nginx-based container image.

Example configuration:

```dockerfile
FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css
COPY script.js /usr/share/nginx/html/script.js

EXPOSE 80
```

---

## 6. Git and GitHub Integration

Created a public GitHub repository for the project.

**GitHub Repository:**

https://github.com/mayupatil5031-glitch/nginx-jenkins-project

### Configure Git Identity

```bash
git config --global user.name "Mayur Patil"

git config --global user.email "mayu.patil5031@gmail.com"
```

### Initialize Git Repository

```bash
cd /opt/nginx-jenkins-project

git init
```

### Add Project Files

```bash
git add .
```

### Commit Changes

```bash
git commit -m "Create Mayur IT Portfolio Website"
```

### Connect GitHub Repository

```bash
git branch -M main

git remote add origin https://github.com/mayupatil5031-glitch/nginx-jenkins-project.git
```

### Push Source Code

```bash
git push -u origin main
```

The website source code was successfully pushed to GitHub.

---

## 7. Install and Configure Podman

Podman is used instead of Docker for container management on CentOS Stream 10.

### Verify Podman

```bash
podman --version
```

Installed version:

Podman 5.6.0

### Build Container Image

From the project directory:

```bash
cd /opt/nginx-jenkins-project

podman build -t localhost/mayur-portfolio:v1 .
```

### Verify Image

```bash
podman images
```

### Run Test Container

```bash
podman run -d \
--name mayur-portfolio-test \
-p 8081:80 \
localhost/mayur-portfolio:v1
```

### Verify Container

```bash
podman ps
```

### Test Website

Open:

http://10.51.25.29:8081

The website can be tested independently before Kubernetes deployment.

---

## 8. Jenkins and GitHub Integration

Created a Jenkins Freestyle project.

### Jenkins Job Name

Mayur-IT-Portfolio

### Configure GitHub Repository

Open Jenkins:

http://10.51.25.29:8080

Navigate to:

1. Dashboard
2. Mayur-IT-Portfolio
3. Configure
4. Source Code Management
5. Select Git
6. Enter repository URL:

```text
https://github.com/mayupatil5031-glitch/nginx-jenkins-project.git
```

7. Configure the required branch.
8. Save the configuration.

### Execute Jenkins Build

Click:

Build Now

Verify:

- Build history
- Console Output
- Git checkout
- Build status

The initial Jenkins job build was successful.

---

## 9. Kubernetes Deployment

The portfolio website is deployed to the two-node Kubernetes cluster.

### Verify Cluster

```bash
kubectl get nodes -o wide
```

### Create Deployment Configuration

Create the YAML file:

```bash
vi deployment.yaml
```

The deployment defines the portfolio application and two replicas.

Example deployment configuration:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mayur-portfolio
spec:
  replicas: 2
  selector:
    matchLabels:
      app: mayur-portfolio
  template:
    metadata:
      labels:
        app: mayur-portfolio
    spec:
      containers:
      - name: nginx
        image: localhost/mayur-portfolio:v1
        imagePullPolicy: IfNotPresent
        ports:
        - containerPort: 80
```

**Important:** This is a reference manifest. For deployment across both VMs, the image must be available to both nodes, for example through Docker Hub or another shared container registry. A `localhost` image on the master is not automatically available on the worker.

### Create Kubernetes Service

The service exposes the website using NodePort.

Example:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: mayur-portfolio-service
spec:
  type: NodePort
  selector:
    app: mayur-portfolio
  ports:
  - port: 80
    targetPort: 80
    nodePort: 30081
```

These two resources can be maintained in the same deployment.yaml file.

### Apply Kubernetes Configuration

```bash
kubectl apply -f deployment.yaml
```

### Verify Deployment

```bash
kubectl get deployments
```

### Verify Pods

```bash
kubectl get pods -o wide
```

Expected:

Two portfolio replicas should become Ready.

### Verify Service

```bash
kubectl get svc
```

Expected NodePort:

```text
80:30081/TCP
```

---

## 10. Resolve Kubernetes NodePort Conflict

During deployment, NodePort 30080 was already allocated.

We investigated the existing services using:

```bash
kubectl get svc -A
```

Found:

```text
default   my-nginx-service   NodePort   80:30080/TCP
```

The existing Nginx service was already using port 30080.

### Solution

Changed the portfolio service NodePort from:

```yaml
nodePort: 30080
```

To:

```yaml
nodePort: 30081
```

Applied the updated configuration:

```bash
kubectl apply -f deployment.yaml
```

This avoids conflicting with the existing Nginx service.

---

## 11. Configure Firewall

The Kubernetes NodePort must be accessible through the node firewall.

Run on both Kubernetes nodes:

```bash
firewall-cmd --permanent --add-port=30081/tcp

firewall-cmd --reload
```

Verify:

```bash
firewall-cmd --list-ports
```

---

## 12. Access the Portfolio Website

The portfolio application is exposed through Kubernetes NodePort.

### Master Node

```text
http://10.51.25.29:30081
```

### Worker Node

```text
http://10.51.25.164:30081
```

Open either address from a computer that can reach the Kubernetes network.

---

## 13. Monitoring with Prometheus and Grafana

Prometheus and Grafana were installed using the kube-prometheus-stack Helm chart.

### Verify Helm

```bash
helm version
```

### Verify Monitoring Pods

```bash
kubectl get pods -n monitoring
```

### Grafana Access

```text
http://10.51.25.29:32000
```

Grafana NodePort:

32000

### Prometheus Access

```text
http://10.51.25.29:32001
```

Prometheus NodePort:

32001

These monitoring tools help observe Kubernetes cluster health, node metrics, CPU and memory usage.

---

## 14. Useful Kubernetes Commands

### Check Nodes

```bash
kubectl get nodes -o wide
```

### Check All Pods

```bash
kubectl get pods -A
```

### Check Deployments

```bash
kubectl get deployments
```

### Check Services

```bash
kubectl get svc -A
```

### Check Application Logs

```bash
kubectl logs -l app=mayur-portfolio
```

### Describe Deployment

```bash
kubectl describe deployment mayur-portfolio
```

### Scale Portfolio Application

```bash
kubectl scale deployment mayur-portfolio --replicas=3
```

Verify:

```bash
kubectl get pods
```

### Scale Back to Two Replicas

```bash
kubectl scale deployment mayur-portfolio --replicas=2
```

---

## 15. Current Project Status

| Component | Status |
|---|---|
| CentOS Master VM | Configured |
| CentOS Worker VM | Configured |
| Kubernetes Cluster | Both nodes Ready |
| Flannel Networking | Installed |
| HTML Portfolio | Created |
| CSS and JavaScript | Created |
| Nginx Dockerfile | Created |
| GitHub Repository | Source pushed |
| Podman | Installed |
| Jenkins | Installed |
| Jenkins Freestyle Job | Created |
| Initial Jenkins Build | Successful |
| Prometheus | Installed |
| Grafana | Installed |
| Kubernetes Deployment | Created |
| NodePort Conflict | Identified; changed to 30081 |
| Firewall Port | Configuration applied |
| Final Browser Verification | Pending confirmation |
| Docker Hub Image Push | Next integration stage |
| Fully Automated CI/CD | Further configuration required |

---

## 16. Future Enhancements

1. Configure Docker Hub credentials securely in Jenkins.
2. Build the portfolio container image automatically through Jenkins.
3. Push the container image to Docker Hub.
4. Configure Kubernetes to pull the image from Docker Hub.
5. Automate Kubernetes deployment from Jenkins.
6. Configure automatic builds when GitHub source code changes.
7. Add Kubernetes rolling updates and rollback.
8. Monitor application availability through Grafana and Prometheus.
9. Configure HTTPS using TLS certificates.
10. Improve website design and add more DevOps project details.

---

## 17. Project Conclusion

Successfully established a two-node Kubernetes environment using CentOS Stream 10.

Developed a professional IT portfolio website using HTML, CSS and JavaScript, hosted it using Nginx, and integrated the source code with GitHub and Jenkins.

Used Podman for container image management and Kubernetes for application deployment.

Also configured Prometheus and Grafana for cluster monitoring.

This project demonstrates practical knowledge of Linux administration, Git, Jenkins, containerization, Nginx, Kubernetes, networking, and infrastructure monitoring.

**Project Owner:** Mayur Patil  
**Project:** IT Portfolio – DevOps CI/CD Implementation
