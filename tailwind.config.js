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
          'sans': ['Red Hat Display', 'sans-serif'], 
          'serif': ['Red Hat Display', 'sans-serif'],
         }, 
         fontSize: {
          'sm': '0.813rem',  
          '4xl': '2.5rem',       
          '5xl': '3.5rem',      
          '6xl': '4rem',   
         },    
        colors: {   
          "coolGray-900": "#111827",      
          "coolGray-600": "#4B5563",       
          "coolGray-500": "#6B7280",      
          "coolGray-400": "#9CA3AF",      
          "coolGray-300": "#D1D5DB",       
          "coolGray-200": "#E5E7EB",      
          "coolGray-50": "#F9FAFB",       
          "gray-50": "#FAFAFA",       
          "blue-500": "#3B82F6",        
          "lightBlue-900": "#0C4A6E",      
          "lightBlue-500": "#0EA5E9",      
          "lightBlue-300": "#CBD5E1",      
          "purple-500": "#A855F7",      
          "teal-700": "#0F766E",        
          "teal-600": "#0D9488",       
          "teal-500": "#14B8A6",       
          "teal-400": "#02AAB0",      
          "teal-300": "#5EEAD4",       
          "teal-200": "#99F6E4",         
          "teal-100": "#00CDAC",        
          "teal-50": "#CCFBF1",       
          "teal-10": "#F0FDFA",       
          "yellow-400": "#FACC15",      
          "yellow-100": "#FEF9C3",      
          "yellow-50": "#FEFCE8",      
          "red-500": "#EF4444",      
          "green-600": "#16A34A",      
          "green-200": "#BBF7D0",      
          "orange-500": "#F97316",      
          "lime-300": "#5EEAD4",      
          "lime-50": "#F7FEE7",      
          "lightBlue-500": "#0EA5E9",      
          "lightBlue-200": "#BAE6FD",      
          "lime-50": "#F7FEE7",      
          "amber-200": "#FDE68A",       
          "emerald-200": "#A7F3D0",       
          "rose-200": "#FECDD3",       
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

