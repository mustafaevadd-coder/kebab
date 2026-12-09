const learning = db.getSiblingDB('kebab_exercises_' + new ObjectId().toHexString());
const first = learning.first_steps;
const show = (label, value) => { print(label); printjson(value); };
show('3.1: список баз', db.adminCommand({ listDatabases: 1, nameOnly: true }).databases);
show('3.1: имя отдельной учебной базы', learning.getName());
show('3.1: вставка', first.insertOne({ name: 'Aurora', color: 'white', weight: 450 }));
show('3.1: список коллекций', learning.getCollectionNames());
show('3.1: число записей', first.countDocuments());
const unicorns = learning.unicorns;
unicorns.insertOne({name: 'Horny', birthday: new Date(1992,2,13,7,47), loves:
['carrot','papaya'], weight: 600, color: 'black', vampires: 63});
unicorns.insertOne({name: 'Aurora', birthday: new Date(1991, 0, 24, 13, 0), loves: ['carrot',
'grape'], weight: 450, color: 'white', vampires: 43});
unicorns.insertOne({name: 'Unicrom', birthday: new Date(1973, 1, 9, 22, 10), loves:
['pear', 'peach'], weight: 984, color: 'black', vampires: 182});
unicorns.insertOne({name: 'Roodles', birthday: new Date(1979, 7, 18, 18, 44), loves:
['apple'], weight: 575, color: 'black', vampires: 99});
unicorns.insertOne({name: 'Solnara', birthday: new Date(1985, 6, 4, 2, 1), loves:['apple',
'carrot', 'chocolate'], weight:550, color:'white', vampires:80});
unicorns.insertOne({name:'Ayna', birthday: new Date(1998, 2, 7, 8, 30), loves: ['strawberry',
'lemon'], weight: 733, color: 'white', vampires: 40});
unicorns.insertOne({name:'Kenny', birthday: new Date(1997, 6, 1, 10, 42), loves: ['grape',
'lemon'], weight: 690, color: 'black', vampires: 39});
unicorns.insertOne({name: 'Raleigh', birthday: new Date(2005, 4, 3, 0, 57), loves: ['apple',
'sugar'], weight: 421, color: 'black', vampires: 2});
unicorns.insertOne({name: 'Leia', birthday: new Date(2001, 9, 8, 14, 53), loves: ['apple',
'watermelon'], weight: 601, color: 'white', vampires: 33});
unicorns.insertOne({name: 'Pilot', birthday: new Date(1997, 2, 1, 5, 3), loves: ['apple',
'watermelon'], weight: 650, color: 'black', vampires: 54});
unicorns.insertOne({name: 'Nimue', birthday: new Date(1999, 11, 20, 16, 15), loves:
['grape', 'carrot'], weight: 540, color: 'white'});
unicorns.insertOne({name: 'Dunx', birthday: new Date(1976, 6, 18, 18, 18), loves: ['grape',
'watermelon'], weight: 704, color: 'black', vampires: 165});
show('3.2: число учебных документов', unicorns.countDocuments());
const queries = [
  { color: 'black', weight: { $gt: 700 } },
  { color: { $ne: 'black' }, weight: { $gte: 701 } },
  { vampires: { $exists: false } },
  { color: 'white', weight: { $lt: 500 } },
  { weight: { $ne: 600 } },
  { color: 'black', $or: [{ loves: 'watermelon' }, { weight: { $gt: 900 } }] },
  { $or: [{ loves: 'apple' }, { loves: 'carrot' }] },
  { $nor: [{ loves: 'apple' }, { loves: 'carrot' }] },
  { $or: [{ loves: 'grape' }, { loves: 'lemon' }] },
  { $or: [{ loves: 'apple' }, { vampires: { $gte: 63 } }] }
];
queries.forEach((query, i) => show('3.2: упражнение ' + (i + 1),
  [4, 6].includes(i) ? unicorns.countDocuments(query) : unicorns.find(query, { _id: 0, name: 1 }).toArray()));
const modify = (n, name, update) => {
  const result = unicorns.updateOne({ name }, update);
  show(n, { changed: result.modifiedCount, document: unicorns.findOne({ name }, { _id: 0 }) });
};
modify('3.2 №11', 'Roodles', { $inc: { weight: -10 } });
modify('3.2 №12', 'Pilot', { $inc: { vampires: 2 } });
modify('3.2 №13', 'Aurora', { $push: { loves: 'sugar' } });
modify('3.2 №14', 'Aurora', { $set: { vaccinated: true } });
show('3.2 №15', unicorns.find({ vaccinated: true }, { _id: 0, name: 1 }).toArray());
modify('3.2 №16', 'Dunx', { $pull: { loves: 'grape' } });
modify('3.2 №17', 'Aurora', { $mul: { weight: 2 } });

modify('3.4 №1', 'Roodles', { $inc: { weight: -10 } });
modify('3.4 №2', 'Kenny', { $set: { weight: 603 } });
show('3.4 №3', unicorns.find({ color: 'black', weight: { $gt: 500 } }, { _id: 0, name: 1 }).toArray());
show('3.4 №4', unicorns.find({}, { _id: 0, name: 1, vampires: 1 }).sort({ vampires: -1 }).toArray());
show('3.4 №5', unicorns.findOne({ name: 'Pilot' }, { _id: 0 }));
modify('3.4 №6', 'Pilot', { $pull: { loves: 'apple' } });
show('3.4 №7', unicorns.find({ color: 'white', weight: { $lt: 500 } }, { _id: 0, name: 1 }).toArray());
modify('3.4 №8', 'Pilot', { $inc: { vampires: 2 } });
modify('3.4 №9', 'Roodles', { $inc: { weight: -10 } });
show('3.4 №10', unicorns.find({ color: 'white', weight: { $gt: 500 } }, { _id: 0, name: 1 }).toArray());
show('3.4 №11', unicorns.find(queries[9], { _id: 0, name: 1 }).toArray());
