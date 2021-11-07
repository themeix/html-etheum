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
          md: '768px', 
          lg: '976px',
          xl: '1024px',
          '2xl': '1320px', 
         },
        fontFamily: {
          'sans': ['Open Sans', 'sans-serif'], 
          'serif': ['Red Hat Display', 'sans-serif'],
         },  
         fontSize: {
          'sm': '0.813rem',  
          '4xl': '2.5rem',       
          '5xl': '3.5rem',      
          '6xl': '4rem',   
         },    
        colors: {   
          "blue-500": "#3B82F6",      
          "blue-100": "#DBEAFE",      
          "lightBlue-500": "#0EA5E9",      
          "lightBlue-400": "#38BDF8",      
          "lightBlue-100": "#E0F2FE",      
          "lightBlue-50": "#F0F9FF",      
          "coolGray-100": "#F3F4F6",      
          "coolGray-200": "#E4E4E7",      
          "coolGray-300": "#D4D4D8",      
          "coolGray-400": "#9CA3AF",      
          "coolGray-600": "#4B5563",      
          "coolGray-900": "#111827",      
          "yellow-500": "#EAB308",      
          "yellow-100": "#FEF9C3",      
          "yellow-50": "#FEFCE8",      
          "orange-100": "#FFEDD5",      
          "orange-400": "#FB923C",      
          "orange-500": "#F97316",      
          "red-500": "#EF4444",      
          "red-100": "#FEE2E2",      
          "-900": "",      
          "white": "#FFFFFF",      
        }, 
        padding: {
          28: '7.5rem', 
         },
         zIndex: {
          '-10': -10,
         }, 
        borderWidth: { 
         '8': '16px',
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
          xl: '0px 20px 25px rgba(0, 0, 0, 0.1), 0px 10px 10px rgba(0, 0, 0, 0.04);',           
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

