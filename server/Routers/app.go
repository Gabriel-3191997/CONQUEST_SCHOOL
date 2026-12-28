package Routers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

// NewApp builds the shared router used by the local server and Vercel handler.
func NewApp() *fiber.App {
	app := fiber.New()
	app.Use(cors.New())
	RegisterRoutes(app)
	return app
}
