import MacWindow from '../../window/MacWindow.jsx'
import './github.scss'
import { useState } from 'react'

const GithubData = [
    {
        img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
        title: "Taskify",
        description: "A task management web app that helps users organize daily work with drag-and-drop support.",
        tech_stack: ["HTML", "CSS", "JavaScript"],
        repo_link: "https://github.com/fakeuser/taskify",
        deploy_link: "https://taskify.vercel.app"
    },
    {
        img: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b",
        title: "WeatherNow",
        description: "A real-time weather forecasting app that displays temperature, humidity, and 7-day forecasts.",
        tech_stack: ["React", "OpenWeather API", "CSS"],
        repo_link: "https://github.com/fakeuser/weathernow",
        deploy_link: "https://weathernow.netlify.app"
    },
    {
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        title: "ShopEase",
        description: "An e-commerce frontend with product filtering, cart functionality, and responsive design.",
        tech_stack: ["React", "Redux", "Tailwind CSS"],
        repo_link: "https://github.com/fakeuser/shopease",
        deploy_link: "https://shopease.vercel.app"
    }
];

const Github = () => {
    return (
        <MacWindow>
            <div className="github">
                {GithubData.map((ele) => {
                    return <div className="project_card">
                        <img src={ele.img} alt="" />

                        <h1>{ele.title}</h1>
                        <div className="project_about">
                            <p>{ele.description}</p>

                            <div className="tech_stack">
                                {ele.tech_stack.map(tech => <h2>{tech}</h2>)}
                            </div>
                        </div>

                        <div className="links">
                            <a href={ele.deploy_link}><p>Live link</p></a>
                            <a href={ele.repo_link}><p>Repo link</p></a>
                        </div>
                    </div>
                })}
            </div>
        </MacWindow>
    )
}

export default Github
