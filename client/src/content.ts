import { AppWindow, ChartColumn, Layers } from 'lucide-vue-next'
import javascript from 'simple-icons/icons/javascript.svg'
import vue from 'simple-icons/icons/vuedotjs.svg'
import react from 'simple-icons/icons/react.svg'
import node from 'simple-icons/icons/nodedotjs.svg'
import python from 'simple-icons/icons/python.svg'
import mongo from 'simple-icons/icons/mongodb.svg'
import tailwind from 'simple-icons/icons/tailwindcss.svg'

export const profile = {
  origin: 'https://www.raymondtdev.co.za',
  github: 'https://github.com/RaymondtDev',
  linkedin: 'https://za.linkedin.com/in/thabiso-phahlamohlaka-533b13b7',
  whatsapp: 'https://wa.me/27661331990',
  email: 'raymondtdev@gmail.com',
  phone: '+27661331990',
}

export const stack = [
  { name: 'JavaScript', icon: javascript },
  { name: 'Vue.js', icon: vue },
  { name: 'React', icon: react },
  { name: 'Node.js', icon: node },
  { name: 'Python', icon: python },
  { name: 'MongoDB', icon: mongo },
  { name: 'Tailwind CSS', icon: tailwind },
]

export const projects = [
  {
    name: 'Vantage',
    category: 'Project management system',
    file: '/vantage.webp',
    height: 687,
    alt: 'Vantage dashboard with project counts, a calendar, and a chart of completed projects',
    description: 'Vantage puts active projects, deadlines and completed work on one screen. The dashboard pairs a calendar with a chart so teams can check upcoming due dates and compare progress over time.',
    repository: 'project-management-system',
    demo: '',
    color: '#c1daba',
  },
  {
    name: 'Electrical Solutions',
    category: 'Electrician website',
    file: '/screenshots/electrical-solutions.webp',
    height: 681,
    alt: 'Electrical Solutions homepage showing an electrician testing a distribution board in Mpumalanga',
    description: 'A website for an electrical contractor in Mpumalanga. Customers can browse installation, repair and solar services, call the team or request a quote.',
    repository: 'electrician-website-demo',
    demo: 'https://electrician-website-demo-red.vercel.app',
    color: '#fdb484',
  },
  {
    name: 'K-Flava',
    category: 'Restaurant website',
    file: '/kflava.webp',
    height: 687,
    alt: 'K-Flava restaurant homepage with an invitation to explore the menu',
    description: 'A restaurant website that puts the menu first. Visitors can explore the food, check payment and delivery options, and find the restaurant’s contact details.',
    repository: 'k-flava-restaurant',
    demo: 'https://k-flava-restaurant.vercel.app',
    color: '#f9d779',
  },
]

export type Project = typeof projects[number]

export const management = {
  name: 'Website and hosting management',
  monthlyPrice: 250,
}

export const packages = [
  {
    name: 'Essential website', price: '4,000', icon: AppWindow,
    description: 'A mobile-friendly business website with one to three pages to showcase your services and help customers find you.',
    features: ['Custom design for mobile and desktop', 'Search engine optimization', 'Fast-loading pages'],
  },
  {
    name: 'Full-stack website', price: '12,000', icon: Layers,
    description: 'A custom web app where customers can sign in and work with their own data.',
    features: ['Responsive interface and server', 'Sign-in and access controls', 'MongoDB or SQL database'],
  },
  {
    name: 'Admin dashboard', price: '18,000', icon: ChartColumn,
    description: 'A working first version of an internal tool for managing operations and tracking results.',
    features: ['Charts and business analytics', 'Secure accounts and permissions', 'Custom design and speed optimization'],
  },
]
