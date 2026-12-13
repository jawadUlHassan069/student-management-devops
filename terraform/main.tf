terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = var.docker_host
}

resource "docker_network" "app" {
  name = "sms-tf-network"
}

resource "docker_volume" "db" {
  name = "sms-tf-db-data"
}

resource "docker_image" "db" {
  name         = "postgres:16-alpine"
  keep_locally = true
}

resource "docker_image" "app" {
  name = "sms-tf-app:latest"
  build {
    context = "${path.module}/.."
  }
}

resource "docker_container" "db" {
  name  = "sms-tf-db"
  image = docker_image.db.image_id
  env = [
    "POSTGRES_USER=sms",
    "POSTGRES_PASSWORD=${var.db_password}",
    "POSTGRES_DB=students",
  ]
  volumes {
    volume_name    = docker_volume.db.name
    container_path = "/var/lib/postgresql/data"
  }
  networks_advanced {
    name    = docker_network.app.name
    aliases = ["db"]
  }
  healthcheck {
    test     = ["CMD-SHELL", "pg_isready -h 127.0.0.1 -U sms -d students"]
    interval = "5s"
    retries  = 10
  }
  wait = true
}

resource "docker_container" "app" {
  name  = "sms-tf-app"
  image = docker_image.app.image_id
  env   = ["DATABASE_URL=postgresql://sms:${var.db_password}@db:5432/students"]
  ports {
    internal = 5000
    external = var.app_port
  }
  networks_advanced {
    name = docker_network.app.name
  }
  depends_on = [docker_container.db]
}