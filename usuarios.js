// importar usuarios
import usuarios from "./usuarios.js";
export default usuarios;

//obtener ususrios activos
function obtenerUsuariosActivos() {
  return usuarios.filter(usuario => usuario.activo === true);
}

console.log(obtenerUsuariosActivos());

//obtener nombre y ciudad de cada usuario
function obtenerNombreYCiudad() {
  return usuarios.map(usuario => {
    return `${usuario.nombre} - ${usuario.domicilio.ciudad}`;
  });
}
console.log(obtenerNombreYCiudad());

function agruparPorCiudad(usuarios) {
  return usuarios.reduce((resultado, usuario) => {
    const { nombre, ciudad } = usuario;
    if (!resultado[ciudad]) {
      resultado[ciudad] = [];
    }
    resultado[ciudad].push(nombre);
    return resultado;
  }, {});
}

const agrupados = agruparPorCiudad(usuarios);
console.log(agrupados);

//Crear una función que calcule el promedio de edad de los usuarios que están activos.

function calcularPromedioEdadActivos() {
  const usuariosActivos = usuarios.filter(usuario => usuario.activo === true);
  const sumaEdades = usuariosActivos.reduce((total, usuario) => total + usuario.edad, 0);
  return sumaEdades / usuariosActivos.length;
}

console.log(calcularPromedioEdadActivos());


