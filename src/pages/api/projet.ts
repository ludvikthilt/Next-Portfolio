import fs from 'fs';
import path from 'path';
import {NextApiRequest, NextApiResponse} from "next";
import projectProps from "@/components/projectProps";


const projetsFilePath = path.join(process.cwd(), 'src/data/projets.json');

function readProjetsFile(){
    let targetFiles : projectProps[] ;
    try {
        const jsonData = fs.readFileSync(projetsFilePath, 'utf-8');
        targetFiles = JSON.parse(jsonData);
        return targetFiles ;
    }catch (error){
        console.error('Erreur lors de la lecture des posts:', error);
        targetFiles = [];
        return targetFiles ;
    }
}

function writeProjetsFile(projets : projectProps[]) {
    try{
        fs.writeFileSync(projetsFilePath,JSON.stringify(projets,null,2));
    }catch (error){
        console.error('Erreur lors de l\'ecriture des posts:', error);
        throw error;
    }
}

function generateId(existingProjets : projectProps[]){
    return existingProjets.length + 1 ;
}


export default function handler(req: NextApiRequest, res: NextApiResponse){
    try{
        if(req.method == "GET"){
            const projets = readProjetsFile();
            res.status(200).json(projets);
        }else if(req.method == "POST"){
            const {title, description, link, date, role} = req.body;
            const existingProjet  = readProjetsFile();
            const newProjet : projectProps = {id : generateId(existingProjet), slug : `projet-${existingProjet.length}`, title : title, description : description, link : link, date : date, role : role}
            existingProjet.push(newProjet);
            writeProjetsFile(existingProjet);
            res.status(201).json({
                message: 'Article ajouté avec succès',
                article: newProjet
            });
        } else {
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).json({error: `Méthode ${req.method} non autorisée`});
        }
    } catch(error) {
        console.error('Erreur dans l\'API handler:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
}




