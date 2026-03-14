# node-struct-validator

Validador de **estructuras de datos en tiempo de ejecución para Node.js**, inspirado en el concepto de **interfaces de TypeScript**, pero diseñado para funcionar en **JavaScript puro**.

`node-struct-validator` permite definir **reglas de validación para campos** y construir **estructuras complejas de objetos** usando una configuración sencilla.

La librería **no modifica los datos**, únicamente valida y devuelve un reporte claro de errores.

Ideal para:

* APIs REST
* Validación de datos antes de guardar en base de datos
* Backend Node.js
* Microservicios
* Validación de payloads HTTP

---

# Instalación

```bash
npm install node-struct-validator
```

---

# Uso básico

Primero definimos las reglas de validación para cada campo.

```javascript
const validator = require("node-struct-validator")


```

# Crear Estructuras Básicas
```javascript
validator.define({
  password:[
    {type:"string", message:"El Campo debe ser un string"},
    {minLength:7, message:"El Campo debe ser minimo de 7 Caracteres"},
    {maxLength:15, message:"El Campo debe ser maximo de 15 caracteres"},
    {containsNumber:true, message:"debe contener almenos un numero"},
    {regex:/[!@#$%&*()]/,   message:"El campo dete tener almenos un caracter especial !@#$%&*()"}
  ]
})

var respuesta = validator.password("admin")
console.log(respuesta)

//respuesta

{
  valid: false,
  errors: [
    'El Campo debe ser minimo de 7 Caracteres',
    'debe contener almenos un numero',
    'El campo dete tener almenos un caracter especial !@#$%&*()'
  ]
}


```
---

# Crear estructuras avanzadas (Interfaces)
Puedes definir **estructuras complejas** de objetos, similares a las **interfaces de TypeScript**.

```javascript
validator.define({

  username:[
    {type:"string", message:"El campo debe ser un texto"},
    {minLength:4, message:"El campo debe tener mínimo 4 caracteres"},
    {maxLength:20, message:"El campo debe tener máximo 20 caracteres"},
    {regex:/^[a-zA-Z0-9_]+$/, message:"Nombre de usuario inválido"}
  ],

  edad:[
    {type:"number", message:"El campo debe ser un número"},
    {min:18, message:"La edad mínima es 18"},
    {max:120, message:"La edad máxima es 120"}
  ]

})

validator.interface("usuario",{

  username:"username",
  edad:"edad"

})
```

---

# Validar datos

```javascript
const resultado = validator.usuario({

  username:"abc***",
  edad:"abc"

})

console.log(resultado)
```

Resultado:

```javascript
{
  valid:false,
  errors:[
    {
      field:"username",
      errors:[
        "Nombre de usuario inválido"
      ]
    },
    {
      field:"edad",
      errors:[
        "El campo debe ser un número"
      ]
    }
  ]
}
```

---

# Reglas de validación disponibles

| Regla           | Descripción                           |
| --------------- | ------------------------------------- |
| `type:"string"` | El valor debe ser texto               |
| `type:"number"` | El valor debe ser numérico            |
| `minLength`     | Longitud mínima de texto              |
| `maxLength`     | Longitud máxima de texto              |
| `min`           | Valor numérico mínimo                 |
| `max`           | Valor numérico máximo                 |
| `regex`         | Validación mediante expresión regular |

Ejemplo:

```javascript
{regex:/^[a-z0-9_]+$/i, message:"Formato inválido"}
```

---

# Crear reglas personalizadas

Puedes extender el sistema de validación agregando reglas propias.

## Registrar una regla

```javascript
validator.rule("GeneroMF",(value)=>{
  var existe = ["M","F"].includes(value)
  return existe  // Si retorna true continua si no muestra el Mensaje configurado
})

validator.rule("contieneNumero",(value)=>{
  return /\d/.test(value)
})
```

## Usarla en las validaciones

```javascript
validator.define({

  password:[
    {type:"string", message:"La contraseña debe ser texto"},
    {contieneNumero:true, message:"La contraseña debe contener al menos un número"}
  ],
  sexo:[
    {GeneroMF:true, message:"El genero debe ser M para Masculino o F para Femenino"}
  ]

})
```

---

# Formato de errores

Todas las validaciones devuelven un objeto con esta estructura:

```javascript
{
  valid: Boolean,
  errors: [
    {
      field: "nombreDelCampo",
      errors: ["mensaje de error"]
    }
  ]
}
```

Esto facilita su uso en APIs.

Ejemplo con Express:

```javascript
if(!resultado.valid){
  return res.status(400).json(resultado)
}
```

---

# Ejemplo completo

```javascript
const validator = require("node-struct-validator")

validator.define({

  username:[
    {type:"string", message:"Debe ser texto"},
    {minLength:4, message:"Mínimo 4 caracteres"}
  ],
  edad:[
    {type:"number", message:"Debe ser número"},
    {min:18, message:"Edad mínima 18"}
  ]

})

validator.interface("usuario",{
  username:"username",
  edad:"edad"
})

const resultado = validator.usuario({
  username:"abc",
  edad:10
})

console.log(resultado)

if(!resultado.valid){
  return res.status(400).json(resultado)
}

```

---

# Ventajas de node-struct-validator

* Validación en tiempo de ejecución
* Inspirado en interfaces de TypeScript
* Sistema extensible de reglas
* Reporte claro de errores
* Librería ligera
* No modifica los datos originales

---

<!-- # Próximas mejoras

Posibles mejoras futuras:

* Validación profunda de objetos anidados
* Validadores asincrónicos
* Validadores integrados (email, uuid, url, ip)
* Optimización de rendimiento -->

---

# Contribuciones

Las contribuciones son bienvenidas.
Si encuentras un error o deseas proponer una mejora, puedes abrir un issue o enviar un pull request.

## ❤️ Apoya el proyecto

Si **node-struct-validator** te ayudó a probar validar tus datos de una forma eficiente puedes apoyar su desarrollo.

[![Donar con MercadoPago](https://img.shields.io/badge/Donar-MercadoPago-009EE3?logo=mercadopago&logoColor=white)](https://link.mercadopago.com.co/johncastiblanco)


# Licencia
Uso personal y educativo únicamente.
El uso comercial requiere autorización del autor.
Ver archivo LICENSE para más información.

# Autor

* John Castiblanco
* <johnescastiblanco@gmail.com>
* <https://waco.com.co>
