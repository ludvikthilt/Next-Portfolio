import React, {useState} from "react";
import modalFormProps from "@/components/modalFormProps";
import styles from "../styles/modalForm.module.css";


const ModalForm : React.FC< modalFormProps> = ({isVisible,onClose}) =>{
    if(!isVisible){
        return null ;
    }
    interface FormData {
        title : string,
        description : string,
        link  : string,
        date : string,
        role : string
    }

    const initialFormData : FormData = {
        title : '',
        description : '',
        link  :'',
        date : '',
        role : ''
    };

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [formData, setFormData] = useState<FormData>(initialFormData);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> )=> {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    const handelSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            fetch('/api/projet', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            }).then(response => {
                if (response.ok) {
                    setFormData({
                        title : '',
                        description : '',
                        link  :'',
                        date : '',
                        role : ''
                    });
                } else {
                   alert('erreur')
                }
            })

            onClose();
        } catch (error) {
            console.error('Erreur :', error);
        }
    }

    return (
        <div className={styles.modalOverlay}>

            <div className={styles.modalContent}>
                <form onSubmit={handelSubmit} method="POST" className={styles.modalForm}>
                    <h1 className={styles.modalTitle}>Ajouter le projet</h1>

                    <div className={styles.inputGroup}>
                        <label htmlFor="title" className={styles.label}>Titre</label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="titre du projet"
                            required={true}
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="description" className={styles.label}>Description</label>
                        <textarea
                            id="description"
                            name="description"
                            onChange={handleChange}
                            value={formData.description}
                            placeholder="description du projet"
                            required={true}
                            className={styles.textarea}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="link" className={styles.label}>Link</label>
                        <input
                            id="link"
                            name="link"
                            onChange={handleChange}
                            type="text"
                            value={formData.link}
                            placeholder="lien vers le projet/ répot du projet"
                            required={true}
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="date" className={styles.label}>Date</label>
                        <input
                            id="date"
                            name="date"
                            onChange={handleChange}
                            type="date"
                            value={formData.date}
                            required={true}
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="role" className={styles.label}>Role</label>
                        <input
                            id="role"
                            name="role"
                            onChange={handleChange}
                            type="text"
                            value={formData.role}
                            placeholder="Role au sein du projet"
                            required={true}
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.buttonGroup}>
                        <button type="submit" className={styles.submitButton}>
                            Ajouter le projet
                        </button>
                        <button type="button" onClick={onClose} className={styles.cancelButton}>
                            Annuler
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default ModalForm;