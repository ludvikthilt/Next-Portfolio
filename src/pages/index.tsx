import ModalForm from "@/components/modalForm";
import Head from 'next/head';
import { useEffect, useState } from 'react';
import Project from "@/components/projet";
import projectProps from "@/components/projectProps";
import styles from "../styles/index.module.css"


export default function Home() {
  const [projets, setProjets] = useState<projectProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState<boolean>(false);


  useEffect(() => {
    async function fetchArticles() {
      try {
        const response = await fetch('/api/projet');
        const data = await response.json();
        setProjets(data);
      } catch (error) {
        console.error('Erreur lors du chargement des articles:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, []);

  if (loading) {
    return <p className={styles.loading}></p>;
  }

  function nextProject(){
    setIndex(index + 1);
  }
  function prevProject(){
    setIndex(index - 1);
  }
  function showModal(){
    setShow(true);
  }
  function hideModal(){
    setShow(false);
  }

  
  return (
      <>
        <Head>
          <title>Portfolio</title>
          <meta name="description" content="portfolio" />
        </Head>
        <header className={styles.header}>
          <nav>
            <button onClick={showModal} className={styles.button}>
              <p>Ajouter un projet</p>
            </button>
          </nav>
        </header>
        <ModalForm isVisible={show} onClose={hideModal}/>
        <main className={styles.main}>
          <h1 className={styles.title}>Bienvenue sur mon Portfolio</h1>

          <div className={styles.projectContainer}>
            {projets && projets.length > 0 ? (
                <>
                  <Project
                      id={projets[index].id}
                      slug={projets[index].slug}
                      title={projets[index].title}
                      description={projets[index].description}
                      link={projets[index].link}
                      date={projets[index].date}
                      role={projets[index].role}
                  />
                  <div className={styles.navigation}>
                    {index > 0 && (
                        <button onClick={prevProject} className={styles.navButton}>
                          précédent
                        </button>
                    )}
                    {index < projets.length - 1 && (
                        <button onClick={nextProject} className={styles.navButton}>
                          suivant
                        </button>
                    )}
                  </div>
                </>
            ) : (
                <p className={styles.noProjects}>Aucun projet à afficher</p>
            )}
          </div>
        </main>
      </>
  );
}