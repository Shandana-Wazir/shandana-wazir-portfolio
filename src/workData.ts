import { PanelsTopLeft, Server, Layers, CloudUpload } from 'lucide-react'

export const services = [
  {title:'Frontend Development', icon:PanelsTopLeft, text:'I build responsive interfaces with Angular and TypeScript so customers can browse, search and complete forms on any device.'},
  {title:'Backend Development', icon:Server, text:'I develop RESTful APIs with Node.js and NestJS, integrate third-party services and design databases in MongoDB or MySQL.'},
  {title:'Full-Stack Development', icon:Layers, text:'I connect customer-facing pages to your internal tools, so a quote request can go straight from a web form to a team dashboard.'},
  {title:'Website Deployment', icon:CloudUpload, text:'I deploy applications to the cloud, check key workflows after launch and maintain the site with bug fixes and performance improvements.'},
]

export const featured = [
  {
    name:'HELP AND HAPPINESS Warehouse Logistics', category:'Logistics', image:'help', client:true,
    repo:'HELP-AND-HAPPINESS-Warehouse-Logistics', demo:'https://help-and-happiness-warehouse-logist.vercel.app',
    text:'A bilingual logistics website where visitors can explore warehousing services, read case studies and request a quote. An admin dashboard helps the team manage services and inquiries.',
    stack:['React','Tailwind CSS','Node.js','Express','MongoDB'],
  },
  {
    name:'Nexora E-Commerce Website', category:'E-commerce', image:'nexora',
    repo:'Nexora-Ecommerce-Website', demo:'https://nexora-ecommerce-website-7jib.vercel.app/',
    text:'An online storefront with product categories and featured collections. Shoppers can save items to a wishlist or add them to their cart.',
    stack:['React','Vite','Tailwind CSS'],
  },
  {
    name:'TechVerse E-Commerce Website', category:'Electronics retail', image:'tech',
    repo:'TechVerse-Ecommerce-Website', demo:'https://tech-verse-ecommerce-website.vercel.app',
    text:'A gadget store with regional shopping options, a wishlist and dedicated categories for audio, wearables and smart home devices.',
    stack:['HTML','Tailwind CSS','JavaScript'],
  },
  {
    name:'Jhagra Construction Website', category:'Construction', image:'jhagra',
    repo:'Jhagra-Construction-Website', demo:'https://jhagra-construction-website.vercel.app',
    text:'A construction company website that brings services, project examples and testimonials together so prospective clients can review the work and get in touch.',
    stack:['React','Vite','Tailwind CSS'],
  },
]
