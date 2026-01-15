const ubhwarna = document.getElementById('ubhwarna');
ubhwarna.onclick = function () {
	// document.body.style.backgroundColor = 'lightblue';
	
	document.body.classList.toggle('biru-muda')
}


const tacakwarna = document.createElement('button');
const tekstombol = document.createTextNode('Acak Warna');
tacakwarna.appendChild(tekstombol);
tacakwarna.setAttribute('type', 'button');
ubhwarna.after(tacakwarna);

tacakwarna.addEventListener('click', function(){
	const r = Math.round(Math.random() * 255 + 1);
	const g = Math.round(Math.random() * 255 + 1);
	const b = Math.round(Math.random() * 255 + 1);
	console.log(r);
	document.body.style.backgroundColor = 'rgb('+ r +','+g +','+b+')';
});
	


const smerah = document.querySelector('input[name=smerah]');
const shijau = document.querySelector('input[name=shijau]');
const sbiru = document.querySelector('input[name=sbiru]');

smerah.addEventListener('change', function(){
	console.log(smerah.value);
	const r = smerah.value;
	const g = shijau.value;
	const b = sbiru.value;
	console.log(r);
	document.body.style.backgroundColor = 'rgb('+ r +','+g +','+b+')';
})

shijau.addEventListener('change', function(){
	console.log(smerah.value);
	const r = smerah.value;
	const g = shijau.value;
	const b = sbiru.value;
	console.log(r);
	document.body.style.backgroundColor = 'rgb('+ r +','+g +','+b+')';
})

sbiru.addEventListener('change', function(){
	console.log(smerah.value);
	const r = smerah.value;
	const g = shijau.value;
	const b = sbiru.value;
	console.log(r);
	document.body.style.backgroundColor = 'rgb('+ r +','+g +','+b+')';
})

document.body.addEventListener('mousemove', function(event){
	const xPos = Math.round((event.clientX / window.innerWidth) * 255); 
	const yPos = Math.round((event.clientY / window.innerWidth) * 255); 
	document.body.style.backgroundColor = 'rgb('+ xPos +','+ yPos +',100)';
})

