//SNACK UNO

// function getPostTitle(id) {
// return new Promise((resolve, reject) => {
// fetch(`https://dummyjson.com/posts/${id}`).then(res => res.json()).then(post => resolve(post.title)).catch(reject)
//});
//}

//etPostTitle(3).then(title => console.log('Titolo del post:', title)).catch(err => console.error(err));


//SNACK DUE
//const lanciaDado = () => {
//return new Promise((resolve, reject) => {
//console.log('Dado lanciato');
//setTimeout(() => {
//const eIncastrato = Math.random() < 0.2;
//if (eIncastrato) {
//reject("Il dado è incastrato. Riprova.")
//} else {
//const result = Math.floor(Math.random() * 6) + 1;
//resolve(result);
//      }
//    }, 3000)
//  })
//}

//lanciaDado().then(result => console.log('Il dado ha lanciato:', result)).catch(err => console.error(err));