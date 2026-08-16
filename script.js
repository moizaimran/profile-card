const username = document.getElementById('username');

const profession= document.getElementById('profession');

const imgUrl=document.getElementById('profilepic');

const bio = document.getElementById('bio');

const btn= document.getElementById('generatecard');

const card= document.getElementById('card-container');



btn.addEventListener('click',()=>{

    if(username.value.trim() && profession.value.trim() && imgUrl.value.trim() && bio.value.trim()){
        const profileCardCont=document.createElement('div');
        profileCardCont.classList.add('card');
        const image = document.createElement('img');
        image.setAttribute('src',imgUrl.value);
        image.setAttribute('alt','Profile picture');
        const name = document.createElement('h2');
        name.textContent=username.value;
        const professionText = document.createElement('h3');
        professionText.textContent= profession.value;
        const bioText= document.createElement('p');
        bioText.textContent=bio.value;
        profileCardCont.appendChild(image);
        profileCardCont.appendChild(name);
        profileCardCont.appendChild(professionText);
        profileCardCont.appendChild(bioText);
        card.appendChild(profileCardCont);
        const delBtn = document.createElement('button');
        profileCardCont.appendChild(delBtn);
        delBtn.textContent='Delete';
        delBtn.addEventListener('click',()=>{
            card.removeChild(profileCardCont);
        })
    username.value='';
    profession.value='';
    imgUrl.value='';
    bio.value='';
        

          

         

        

    }else{

        return alert('Please fill out all fields');

    }

})