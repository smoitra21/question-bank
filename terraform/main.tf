terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {}

resource "docker_image" "questionbank" {
  name = "questionbank:latest"
  build {
    context = "${path.module}/.."
  }
}

resource "docker_volume" "questionbank_data" {
  name = "questionbank_data"
}

resource "docker_container" "questionbank" {
  name  = "questionbank"
  image = docker_image.questionbank.image_id

  ports {
    internal = 3000
    external = 3000
  }

  volumes {
    volume_name    = docker_volume.questionbank_data.name
    container_path = "/app/prisma"
  }

  env = ["NODE_ENV=production"]
  restart = "unless-stopped"
}

output "app_url" {
  value = "http://localhost:3000"
}
