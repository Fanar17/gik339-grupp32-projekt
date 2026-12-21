const path = require('path');
const Database = require('better-sqlite3');

const DB_FILE = path.join(__dirname, 'artiklar.db');

function openDatabase() {
    return new Database(DB_FILE);
}

function createTable() {
    const db = openDatabase();

    const tableExists = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='articles'").get();
    if (!tableExists) {
        db.exec(`CREATE TABLE articles (
            id         INTEGER  PRIMARY  KEY AUTOINCREMENT,
            name       TEXT     NOT NULL,
            category   TEXT     NOT NULL,
            price      INTEGER  NOT NULL,
            days       INTEGER  NOT NULL,
            color      TEXT     NOT NULL,
            image      TEXT     NOT NULL DEFAULT  '',
            description TEXT     NOT NULL DEFAULT  '' 
       
        );
        ´);
        
           
            
            const photo = (id) => 'https://imges.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&h=400&q=70';

            const insert = db.prepare('
            INSERT INTO articles(name, category, price, days, color, image, description)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ');
            insert.run('lägga upp byxor', 'Lagning', 180, 3, 'vit', photo('1637069585336-827b298fe84a'), 'Vanlig fåll, jeans eller kostymbyxor.');
            insert.run('Byta dragkedja i jacka','Lagning', 450, 7, 'grafit', photo('1727517016634-6fdfc18525c1'), 'Ny dragkedja ingår i priset.');
            insert.run('Sy in kavaj', 'Ändring', 550, 10, 'sten', photo('1598808503746-f34c53b9323e'),'Tas in i sidorna efter provning.');
            insert.run('korta klänning', 'Ändring', 390, 7,'sand', photo('1591221662157-6f62de5508eb'), 'Även klänning med foder.');
            insert.run('kemtvätt kostym', 'Kemtvätt', 320, 4, 'grafit', photo('1585412459272-762fb93357c3'), 'kavaj och byxor.');
            insert.run('Sy gardiner', 'Sömnad', 700, 14,'linne', photo('1578500467296-441a11d5d55a'),
            'Gardiner sydda efetr mått.');
        }
        
            db.close();
        }
        
            module.exports = {openDatabase, createTable};