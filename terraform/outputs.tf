output "app_url" {
  value = "http://localhost:${var.app_port}"
}

output "containers" {
  value = [docker_container.db.name, docker_container.app.name]
}