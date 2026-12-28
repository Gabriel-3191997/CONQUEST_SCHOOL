package handler

import (
	"net/http"

	"github.com/gofiber/fiber/v2/middleware/adaptor"
	"server/Routers"
)

var routes = adaptor.FiberApp(Routers.NewApp())

func Handler(w http.ResponseWriter, r *http.Request) {
	routes(w, r)
}
