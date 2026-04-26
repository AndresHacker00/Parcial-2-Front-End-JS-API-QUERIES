const url = 'https://randomuser.me/api/?results=3&gender=female&nat=MX,ES&inc=name,email,phone,nat';

const obtenerUsuarias = async () => {
  try {
    const response = await fetch(url);
    
    const data = await response.json();
    
    data.results.forEach(user => {
      console.log(`Nombre: ${user.name.first} ${user.name.last}`);
      console.log(`Nacionalidad: ${user.nat}`);
      console.log(`Email: ${user.email}`);
      console.log(`Teléfono: ${user.phone}`);
      console.log('-------------------'); 
    });

  } catch (error) {
    console.error('Error al obtener los datos:', error);
  }
};

obtenerUsuarias();