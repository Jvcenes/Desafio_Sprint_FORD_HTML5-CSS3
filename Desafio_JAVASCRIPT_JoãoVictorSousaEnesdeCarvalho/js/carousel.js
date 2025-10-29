

//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {
    constructor(img, title, url){
        this.img = img;
        this.title = title;
        this.url = url;
    }
    
      
    static Start(arr){
        if(arr){

            if(arr.length > 0){
                Carousel._arr = arr;
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); },5000);
            }
            
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static _resetInterval(){
        if (Carousel._interval){ 
            clearInterval(Carousel._interval);
        }
        Carousel._interval = setInterval(() => Carousel.Next(), 5000);
    }

    static Next(manual = false){
        if(Carousel._sequence == Carousel._size){
            Carousel._sequence = 0;
        }

        const carousel = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');
        const atual = Carousel._arr[Carousel._sequence];

        carousel.innerHTML = `<img src="${atual.img}" alt="">`;
        carouselTitle.innerHTML = `<a href="${atual.url}">${atual.title}</a>`;

        Carousel._sequence++;

        if (manual){
            Carousel._resetInterval();
        }
    }

    static Back(){
        Carousel._sequence-=2;
        if(Carousel._sequence < 0){
            Carousel._sequence = Carousel._size - 1;
        }
        
        Carousel.Next(true);
        // const carousel = document.getElementById('carousel');
        // const carouselTitle = document.getElementById('carousel-title');
        // const atual = Carousel._arr[Carousel._sequence];
        
        // carousel.innerHTML = `<img src="${atual.img}" alt="">`;
        // carouselTitle.innerHTML = `<a href="${atual.url}">${atual.title}</a>`;
        
    }
    
};

