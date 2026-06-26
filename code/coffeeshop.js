
$(document).ready(function() {
        $('nav a').click(function(event) {
            event.preventDefault(); 
    
            const target = $(this).attr('href'); 
    
            
            $('html, body').animate({
                scrollTop: $(target).offset().top - 60 
            }, 800, function() {
                
                $(target).addClass('visible');
            });
        });
        

    const images = [
        '../image/gallery1.jpeg',
        '../image/gallery2.jpeg',
        '../image/gallery3.jpeg'
    ];
    let currentIndex = 0;
    function changeImage() {
        $('#gallery-image').fadeOut(200, function() {
            $(this).attr('src', images[currentIndex]).fadeIn(200);
        });
        currentIndex = (currentIndex + 1) % images.length; 
    
    setInterval(changeImage,4000);
    function updateImage() {
        $('#gallery-image').attr('src', images[currentIndex]);
    }

    $('#next').click(function() {
        currentIndex = (currentIndex + 1) % images.length;
        updateImage();
        
    });

});

function openLightbox(src) {
    document.getElementById("lightbox-image").src = src; 
    document.getElementById("lightbox").style.display = "block";
}

// Function to close the lightbox
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none"; 
}


let currentIndex = 0;
const images = [
    'gallery1.jpeg',
    'gallery2.jpeg',
    'gallery3.jpeg'
];

function updateImage(index) {
    document.getElementById("lightbox-image").src = images[index];
}

document.getElementById("next").onclick = function() {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage(currentIndex);
};

document.getElementById("prev").onclick = function() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage(currentIndex);
};
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); 
    alert('Thank you for your message!'); 
});