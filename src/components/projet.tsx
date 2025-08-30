import React from "react";
import projectProps from "./projectProps"
import styles from "../styles/project.module.css"


const Project :     React.FC<projectProps> = ({title, description, link, date, role}) => {
    const formated_date = new Date(date).toLocaleDateString("en-US");


    return (
        <div className={styles.projectCard}>
            <h2 className={styles.projectTitle}>{title}</h2>
            <p className={styles.projectDescription}>{description}</p>
            <a href={link} className={styles.projectLink}>
                Consulter le projet
            </a>
            <div className={styles.projectMeta}>
                <p className={styles.projectRole}>
                    <span className={styles.roleLabel}>Rôle:</span> {role}
                </p>
                <time className={styles.projectDate}>
                    Réalisé le {formated_date}
                </time>
            </div>
        </div>
    );

}


export default Project;