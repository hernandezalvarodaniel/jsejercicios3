function Libro(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  
  this.prestado = false;

  this.prestar = function() {
    if (!this.prestado) {
      this.prestado = true;
      console.log(`El libro "${this.titulo}" ha sido prestado.`);
    } else {
      console.log(`Error: El libro "${this.titulo}" ya está prestado.`);
    }
  };
}

// Ejemplo 
let libro1 = new Libro("El código Da Vinci", "Dan Browm");
libro1.prestar(); // Primera vez
libro1.prestar(); // Segunda vez (error)
