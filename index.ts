import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
const port = 3001; 

app.use(cors());
app.use(express.json());

type Book = {
    _id: string; 
    title: string;
    author: string;
    pages: number;
    createdAt: Date; 
    updatedAt: Date; 
};

let books: Book[] = [
  {
    _id: "60f5c2d3e1b8a12b4c9d6e7f",
    title: "string",
    author: "string",
    pages: 100,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "60f5c2d3e1b8a12b4c9d6e80",
    title: "Otro libro",
    author: "Autor X",
    pages: 250,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

app.get("/", (_req, res) => {
 res.json({
   message: "Hey, estás conectado"
 });
});

app.get("/api/books", (_req, res) => {
 res.json(books);
});


// POST
app.post("/api/books", (req, res) => {
  try {
    const { title, author, pages } = req.body;

    if (typeof title !== "string" || typeof author !== "string" || typeof pages !== "number") {
        res.status(400).json({ 
        message: "Bad Request"
    });
    }

    const lastId = books.at(-1)?._id ?? "0";

    const newBook: Book = {
      _id: "60f5c2d3e1b8a12b4c9d6e7j",
      title: "string",
      author: "string",
      pages: 180,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    books.push(newBook);

    res.status(201).json(newBook);

  } catch (error) {
    console.error("Error en POST /api/books:", error);
    res.status(500).json({ 
        message: "Internal server error" 
    });
  }
});


//GET
app.get("/api/books/:id", (req, res) => {
  try {
    const idParams = req.params.id;  
    const buscado = books.find((elem) => elem._id === idParams);  

    if (buscado) {              
      res.json(buscado);
    } else {
      res.status(404).json({
        message: "Not found",     
      });
    }
  } catch (error) {
    console.error("Error en GET /api/books/:id:", error); 
    res.status(500).json({
        message: "Internal server error"
    }); 
  }
});


//PUT
app.put("/api/books/:id", (req, res) => {
  try {
    const idParams = req.params.id; 
    const existe = books.some((elem) => elem._id === idParams);


    if (!existe) {
      res.status(404).json({ 
        message: "Not found" 
    });
    }


    const { title, author, pages } = req.body;

    if (!("title" in req.body) && !("author" in req.body) && !("pages" in req.body)) {
      res.status(400).json({ 
        message: "Se necesita al menos un parametro" 
    });
    }

    if ("title" in req.body && typeof title !== "string") {
      res.status(400).json({ 
        message: "Title debe de ser un string" 
    });
    }
    if ("author" in req.body && typeof author !== "string") {
      res.status(400).json({ 
        message: "Author debe de ser un string" 
    });
    }
    if ("pages" in req.body && (typeof pages !== "number" || !Number.isFinite(pages))) {
      res.status(400).json({ 
        message: "Pages debe de ser un numero" 
    });
    }

    
    books = books.map((elem) =>
      idParams === elem._id
        ? { ...elem, ...req.body, updatedAt: new Date() }
        : elem
    );

    const actualizado = books.find((elem) => elem._id === idParams)!;

    res.status(200).json({
      _id: actualizado._id,
      title: actualizado.title,
      author: actualizado.author,
      pages: actualizado.pages,
      createdAt: actualizado.createdAt,
      updatedAt: actualizado.updatedAt
    });

  } catch (error) {
    console.error("Error en PUT /api/books/:id:", error);
    res.status(500).json({ 
        message: "Internal server error" 
    });
  }
});


//DELETE
app.delete("/api/books/:id", (req, res) => {
  try {
    const idParams = req.params.id; 
    const existe = books.some((elem) => elem._id === idParams);

    if (!existe) {
      res.status(404).json({ 
        message: "Not found" 
    });
    }

    books = books.filter((elem) => elem._id !== idParams);
    res.status(200).json({ 
        message: "Deleted successfully" 
    });

  } catch (error) {
    console.error("Error en DELETE /api/books/:id:", error);
    res.status(500).json({ 
        message: "Internal server error" 
    });
  }
});


const testApi = async (): Promise<void> => {
  const baseURL = "http://localhost:3001";    

  try {
    const respuestaGet = await axios.get(`${baseURL}/api/books`);
    console.log("Libros iniciales:", respuestaGet.data);

    const respuestaPost = await axios.post(`${baseURL}/api/books`, {
        _id: "12345",
      title: "Nuevo Libro",
      author: "Autor Nuevo",
      pages: 180,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log("Libro creado:", respuestaPost.data);
    
    const respuestaGet2 = await axios.get(`${baseURL}/api/books`);
    console.log("Libros después del POST:", respuestaGet2.data);

    await axios.put(`${baseURL}/api/books/${respuestaPost.data._id}`, {
      pages: 200
    });
    console.log(`Libro con id ${respuestaPost.data._id} modificado.`);

    const respuestaGet3 = await axios.get(`${baseURL}/api/books`);
    console.log("Libros tras el PUT:", respuestaGet3.data);

    await axios.delete(`${baseURL}/api/books/${respuestaPost.data._id}`);
    console.log(`Libro con id ${respuestaPost.data._id} eliminado.`);

    const respuestaGetFinal = await axios.get(`${baseURL}/api/books`);
    console.log("Libros finales:", respuestaGetFinal.data);
  } catch (error) {
    console.log("Error en testApi:");
  }
};

app.listen(port, () => {
  console.log(`Servidor en http://localhost:${port}`);
  
  setTimeout(() => {
    testApi();
  }, 1000);
});