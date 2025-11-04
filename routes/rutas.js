import {Router} from "express" //desestructuración {Router}
import {nuevoContacto, mostrarContactos, buscarContactoPorID, editarContacto, buscarContactoPorNombre, borrarContacto} from "../bd/contactosBD.js"

const router = Router()

var artistas = ["Van Gog", "Bethoven", "Mozart", "Da Vinci"]

router.get("/", (req, res)=>{
	res.render("home",{artistas})
})

router.get("/contacto", (req, res) => {
  res.render("contacto");
})

router.post("/contacto", async (req, res) => {
 	var nombre=req.body.nombre
 	var edad=req.body.edad
 	console.log("Nombre: " + nombre + "Edad: " + edad)
 	const respuestaMongo = await nuevoContacto(req.body)
 	console.log(respuestaMongo)
  res.render("RecibirDatos", {nombre,edad})
})

router.get("/mostrarContactos", async(req, res)=>{
	const contactosBD = await mostrarContactos()
	res.render("mostrarContactos", {contactosBD})
})	

router.get("/editarContacto/:id", async(req, res)=>{
	const id = req.params.id
	const contactosBD = await buscarContactoPorID(id)
	res.render("editarContacto", {contactosBD})
})

router.post("/editarContacto", async(req, res)=>{
	const respuestaMongo = await editarContacto(req.body)
	res.redirect("/mostrarContactos")
})

router.post("/buscarContacto", async(req, res)=>{
	const contactosBD = await buscarContactoPorNombre(req.body.buscar)
	res.render("mostrarContactos", {contactosBD})
})

router.get("/info:c", (req,res)=>{
	var c = req.params.c
	var texto = req.params.texto
	console.log(c)
	res.render("info", {c, texto})
})

router.get("/borrarContacto/:id", async function(req, res){
	const id = req.params.id
	const respuestaMongo = await borrarContacto(id)
	res.redirect("/mostrarContactos")
})

export default router 