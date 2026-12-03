import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const imageDir = "/images/thrash-buddy";

const screenshots: ToolScreenshot[] = [
  {
    src: "frontend.webp",
    alt: "Easy Usage",
    text: "Deploy and manage your testing infrastructure with simple scripts and an intuitive frontend. Powerful under the hood, simple on the surface. The frontend helps you tackle complex tasks with ease.",
  },
  {
    src: "settings.webp",
    alt: "Distributed Load Testing",
    text: "Simulate large-scale traffic using k6 across multiple Kubernetes pods of your desired sizes (number of agents, CPU and Memory). ThrashBuddy can create loads on your system that you might not be ready for: take care!",
  },
  {
    src: "dashboard.webp",
    alt: "Real-Time Dashboard",
    text: "Monitor your app's performance in real time with Grafana dashboards powered by Prometheus. See metrics like response time and throughput at a glance.",
  },
  {
    src: "eks.webp",
    alt: "Kubernetes Integration",
    text: "ThrashBuddy integrates seamlessly with Kubernetes, and thus allowing you to run it on many cloud providers and on-premises. The cloud tools may offer additional support to you.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Groovy", url: "https://groovy-lang.org/" },
  { name: "k6", url: "https://k6.io/" },
  { name: "Grafana", url: "https://grafana.com/" },
  { name: "Prometheus", url: "https://prometheus.io/" },
  { name: "Testing", url: "https://en.wikipedia.org/wiki/Software_testing" },
  { name: "DevOps", url: "https://en.wikipedia.org/wiki/DevOps" },
  { name: "Cloud", url: "https://en.wikipedia.org/wiki/Cloud_computing" },
  { name: "Kubernetes", url: "https://kubernetes.io/" },
  { name: "Helm", url: "https://helm.sh/" },
  { name: "Spring Boot", url: "https://spring.io/projects/spring-boot" },
  { name: "Gradle", url: "https://gradle.org/" },
  { name: "Docker", url: "https://www.docker.com/" },
  { name: "Minikube", url: "https://minikube.sigs.k8s.io/" },
];

const needs: string[] = [
  "Docker: Docker Desktop with Kubernetes enabled for a local run",
  "A Bash shell (Git Bash is enough on Windows)",
  "Helm and kubectl",
  "For AWS: eksctl, the AWS CLI and AWS credentials",
];

const steps: ToolStep[] = [
  {
    title: "Clone the repository",
    text: (
      <>Get the code from <a href="https://github.com/nobuddyorg/ThrashBuddy" target="_blank" rel="noopener noreferrer">GitHub</a> and open a Bash shell in the project root.</>
    ),
  },
  {
    title: "Build the images",
    text: "One command builds every image the cluster needs.",
    code: "./buddy.sh docker build-all",
  },
  {
    title: "Install into your cluster",
    text: "This installs ThrashBuddy with Helm into the cluster kubectl currently points at.",
    code: "./buddy.sh helm install",
  },
  {
    title: "On Linux with Minikube",
    text: "Minikube cannot use the host network, so forward a port and open localhost on port 8080.",
    code: "export SUFFIX=:8080\n./buddy.sh helm install\nkubectl port-forward svc/ingress-nginx-controller 8080:80",
  },
  {
    title: "Move to AWS when you are ready",
    text: "This creates an EKS cluster and pushes the images. Delete the cluster again when you are done.",
    code: "./buddy.sh aws create-cluster\n./buddy.sh aws delete-cluster",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "One entry script",
    text: "Everything goes through buddy.sh. Called without arguments, it lists its command groups: aws, docker and helm.",
  },
  {
    title: "Local cluster first",
    text: "Docker Desktop's built-in Kubernetes is the recommended place to start before anything costs money.",
  },
  {
    title: "EKS on Fargate",
    text: "On AWS the pods run on Fargate without worker nodes to manage. Only the ingress runs on a small EC2 instance.",
  },
  {
    title: "Cluster as code",
    text: "Creating the cluster sets up the control plane, networks, security groups and the Fargate profile through eksctl and CloudFormation.",
  },
  {
    title: "Tests inside the cluster",
    text: "The integration tests run as pods in the cluster itself.",
  },
];

const notes: string[] = [
  "On Fargate there is currently no permanent storage.",
  "After creating the AWS cluster, kubectl talks to it and not to your local cluster, until you switch the context or delete the cluster.",
  "A running AWS cluster costs money until you delete it.",
];

export default function ThrashBuddyClient({
  title,
  githubUrl,
}: {
  title: string;
  githubUrl: string;
}) {
  return (
    <ToolClientPage
      title={title}
      githubUrl={githubUrl}
      githubLabel="thrash github"
      githubText="View the repository on GitHub and try it out on your infrastructure"
      imageDir={imageDir}
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
      description={
        <>
          <p><strong>ThrashBuddy</strong> is your go-to solution for cloud-native performance testing. Whether you&apos;re preparing for a product launch or scaling your infrastructure, ThrashBuddy helps you simulate real-world load with confidence.</p>
          <p>Built on top of powerful tools like k6, Prometheus, and Grafana, it enables distributed load testing across Kubernetes clusters, giving you deep insights into how your app performs under pressure.</p>
        </>
      }
    />
  );
}
