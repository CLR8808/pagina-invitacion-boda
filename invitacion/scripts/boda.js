// carrusel.js - Script para el funcionamiento del carrusel de fotos

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const carrusel = document.getElementById('carrusel');
    const slides = document.querySelectorAll('.carrusel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicadores = document.querySelectorAll('.indicador');
    
    // Variables de estado
    let currentIndex = 0;
    let autoPlayInterval;
    const totalSlides = slides.length;
    const autoPlayDelay = 5000; // 5 segundos
    
    // Función para mover el carrusel a un índice específico
    function goToSlide(index) {
        // Asegurar que el índice esté dentro de los límites
        if (index < 0) {
            currentIndex = totalSlides - 1;
        } else if (index >= totalSlides) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        
        updateCarrusel();
    }
    
    // Función para actualizar la posición del carrusel
    function updateCarrusel() {
        // Mover el carrusel
        carrusel.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Actualizar indicadores
        updateIndicadores();
        
        // Reiniciar el autoplay
        resetAutoPlay();
    }
    
    // Función para actualizar los indicadores
    function updateIndicadores() {
        indicadores.forEach((indicador, index) => {
            if (index === currentIndex) {
                indicador.classList.add('activo');
            } else {
                indicador.classList.remove('activo');
            }
        });
    }
    
    // Función para ir a la slide anterior
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }
    
    // Función para ir a la siguiente slide
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }
    
    // Función para iniciar el autoplay
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    // Función para detener el autoplay
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    // Función para reiniciar el autoplay
    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }
    
    // Función para manejar eventos de teclado
    function handleKeydown(event) {
        switch(event.key) {
            case 'ArrowLeft':
                prevSlide();
                break;
            case 'ArrowRight':
                nextSlide();
                break;
            case 'Escape':
                // Opcional: detener autoplay al presionar Escape
                stopAutoPlay();
                break;
        }
    }
    
    // Inicialización del carrusel
    function initCarrusel() {
        // Configurar eventos para los botones
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
        
        // Configurar eventos para los indicadores
        indicadores.forEach(indicador => {
            indicador.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                goToSlide(index);
            });
        });
        
        // Configurar eventos de teclado
        document.addEventListener('keydown', handleKeydown);
        
        // Pausar autoplay al hacer hover sobre el carrusel
        carrusel.parentElement.addEventListener('mouseenter', stopAutoPlay);
        carrusel.parentElement.addEventListener('mouseleave', startAutoPlay);
        
        // Pausar autoplay al tocar en dispositivos táctiles
        carrusel.parentElement.addEventListener('touchstart', stopAutoPlay);
        carrusel.parentElement.addEventListener('touchend', function() {
            setTimeout(startAutoPlay, 3000); // Reanudar después de 3 segundos
        });
        
        // Iniciar autoplay
        startAutoPlay();
        
        // Asegurar que el carrusel esté en la posición inicial
        updateCarrusel();
    }
    
    // Inicializar el carrusel cuando el DOM esté listo
    initCarrusel();
    
    // Opcional: Manejar cambios de visibilidad de la página
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    });
});