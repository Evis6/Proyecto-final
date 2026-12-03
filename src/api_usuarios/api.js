import http from 'http';

const usuarios = [
{
    id: 1,
    nombre: 'Rodrigo Vladimir',
    apellidos: 'Alcántara Gutiérrez',
    urlImagen: 'https://randomuser.me/api/portraits/men/11.jpg',
    fechaNacimiento: '2004-03-14'
  },
  {
    id: 2,
    nombre: 'Evis',
    apellidos: 'Amponsah Omane',
    urlImagen: 'https://randomuser.me/api/portraits/men/12.jpg',
    fechaNacimiento: '2006-12-05'
  },
  {
    id: 3,
    nombre: 'Zakaria',
    apellidos: 'Bourahla Boudaoudi',
    urlImagen: 'https://randomuser.me/api/portraits/men/13.jpg',
    fechaNacimiento: '2003-11-22'
  },
  {
    id: 4,
    nombre: 'Daniel Ionut',
    apellidos: 'Carindatoiu',
    urlImagen: 'https://randomuser.me/api/portraits/men/14.jpg',
    fechaNacimiento: '2005-08-04'
  },
  {
    id: 5,
    nombre: 'Cristian',
    apellidos: 'Ceamanos',
    urlImagen: 'https://randomuser.me/api/portraits/men/15.jpg',
    fechaNacimiento: '2002-01-19'
  },
  {
    id: 6,
    nombre: 'Andrés',
    apellidos: 'Dimidov Argente',
    urlImagen: 'https://randomuser.me/api/portraits/men/16.jpg',
    fechaNacimiento: '2006-07-28'
  },
  {
    id: 7,
    nombre: 'Abderrahman',
    apellidos: 'Labiod Toumi',
    urlImagen: 'https://randomuser.me/api/portraits/men/17.jpg',
    fechaNacimiento: '2004-12-09'
  },
  {
    id: 8,
    nombre: 'Gonzalo',
    apellidos: 'Lázaro Rodrigo',
    urlImagen: 'https://randomuser.me/api/portraits/men/18.jpg',
    fechaNacimiento: '2001-09-17'
  },
  {
    id: 9,
    nombre: 'Noelia',
    apellidos: 'Orleans López',
    urlImagen: 'https://randomuser.me/api/portraits/women/21.jpg',
    fechaNacimiento: '2005-02-25'
  },
  {
    id: 10,
    nombre: 'Sergio',
    apellidos: 'Ruiz-Peinado Romanos',
    urlImagen: 'https://randomuser.me/api/portraits/men/19.jpg',
    fechaNacimiento: '2000-06-11'
  },
  {
    id: 11,
    nombre: 'Jorge',
    apellidos: 'Ucendo Thomas',
    urlImagen: 'https://randomuser.me/api/portraits/men/20.jpg',
    fechaNacimiento: '2003-04-03'
  },
  {
    id: 12,
    nombre: 'Máximo',
    apellidos: 'Yuste Palacián',
    urlImagen: 'https://randomuser.me/api/portraits/men/21.jpg',
    fechaNacimiento: '2002-10-30'
  }
];

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('No encontrado');
  }
});

server.listen(3000, () => {
  console.log('Servidor API en http://localhost:3000');
});