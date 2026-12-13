variable "docker_host" {
  type    = string
  default = "npipe:////.//pipe//docker_engine"
}

variable "db_password" {
  type      = string
  default   = "sms123"
  sensitive = true
}

variable "app_port" {
  type    = number
  default = 8081
}