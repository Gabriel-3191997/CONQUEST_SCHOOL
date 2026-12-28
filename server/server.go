package main

import (
	"log"
	"os"

	"server/Routers"
)

func main() {
	app := Routers.NewApp()

	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}
	if err := app.Listen(":" + port); err != nil {
		log.Fatal(err)
	}
}
