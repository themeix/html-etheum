const plugin = require('tailwindcss/plugin')  
const colors = require('tailwindcss/colors') 
module.exports = {
  mode: 'jit',
  purge: ['./*.html'],
  darkMode: false,
  corePlugins: {
    container: true  
  },
  theme: {
       extend: {   
         container: {
          center: true,
          padding: '1rem',
         }, 
         screens: {
          sm: '480px',
          md: '768px',
          lg: '976px',
          xl: '1440px',
         },
        fontFamily: {
          'sans': ['Red Hat Display', 'sans-serif'], 
          'serif': ['Red Hat Display', 'sans-serif'],
         },
         fontSize: {
          'sm': '0.813rem', 
         },
        colors: {   
          "black": "#111827",  
          "black-50": "#E2E8F0",       
          "black-100": "#4B5563",    
          "black-200": "#77818d",         
          "white": "#ffffff",
          "red": "#FF4C3F",  
          "red-50": "#FEF2F2",
          "red-100": "#ffe6e6",
          "green": "#02AAB0",
          "green-100": "#00CDAC", 
          "indigo": "#4974E6",        
          "indigo-50": "#F6F8FD",        
          "indigo-100": "#EDF2FD",        
          "indigo-200": "#DBE3FA",        
          "blue": "#4776E6",        
          "blue-50": "#F0F9FF",       
          "blue-100": "#E0F2FE",       
          "gray": "#9CA3AF",               
          "gray-50": "#E5E7EB",               
          "gray-100": "#F3F4F6",               
          "gray-200": "#656975",      
          "purple": "#8E54E9",       
          "purple-50": "#FAF5FF",       
          "purple-100": "#F3E8FF",       
          "yellow": "#FDE68A",       
          "yellow-50": "#F7FEE7",       
          "yellow-100": "#e8f7c6",      
        }, 
        borderRadius: {
        'sm': '4px',
          DEFAULT: '8px',
        'md': '20px',
        'lg': '40px',  
        },
        boxShadow: {
          DEFAULT: '0px 1px 2px rgba(0, 0, 0, 0.06), 0px 1px 3px rgba(0, 0, 0, 0.1);',  
          sm: '0px 11.3915px 25.4634px rgba(73, 116, 230, 0.04), 0px 6.38599px 14.2746px rgba(0, 0, 0, 0.035), 0px 3.39155px 7.58112px rgba(0, 0, 0, 0.0282725), 0px 1.4113px 3.15467px rgba(185, 202, 248, 0.06)', 
          lg: '0px 100px 80px rgba(102, 102, 102, 0.07), 0px 41.7776px 33.4221px rgba(102, 102, 102, 0.0118884), 0px 22.3363px 17.869px rgba(102, 102, 102, 0.00745993), 0px 12.5216px 10.0172px rgba(102, 102, 102, 0.0108709), 0px 6.6501px 5.32008px rgba(102, 102, 102, 0.016841), 0px 2.76726px 2.21381px rgba(102, 102, 102, 0.021471);',           
          none: 'none',    
        },    
        backgroundSize: {
          'size-200': '200% 200%',
        }, 
        backgroundPosition: {
          'pos-0': '0% 0%',
          'pos-100': '100% 100%',
        },  
    },
  },
  // Other stuff
};

