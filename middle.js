const express=require("express")
const app= express();
const mysql = require("mysql2");

const db= mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'property_management'
});

db.connect(err => {
    if (err) {
        console.error('not connected', err);
        return;
    }
    console.log('db connected');
});



app.get('/propert',(req,res)=>{
    db.query('SELECT * FROM propert' ,(err,result)=>{
        if(err){
            return res.status(500).json({message:'no data'});
        }
        res.send(result);
    });
});



app.get('/tenants',(req,res)=>{
    db.query('SELECT * FROM tenants ' ,(err,result)=>{
        if(err){
            return res.status(500).json({message:'no data'});
        }
        res.send(result);
    });
});

app.get('/leases',(req,res)=>{
    db.query('SELECT * FROM leases' ,(err,result)=>{
        if(err){
            return res.status(500).json({message:'no data'});
        }
        res.send(result);
    });
});


 app.get('/propert/:id',(req,res)=>{
        db.query('SELECT * FROM WHERE id=?');
        [id],
        (err,result)=>{
            if(error){
                return res.status(500).json({message:'unable to fetch'})
                
            }
            if(result ===0){
                res.send('id not exist')
            }
            res.send(result)
        }
    });
    
     app.get('/leases/:id',(req,res)=>{
        db.query('SELECT * FROM WHERE id=?');
        [id],
        (err,result)=>{
            if(error){
                return res.status(500).json({message:'unable to fetch'})
                
            }
            if(result ===0){
                res.send('id not exist')
            }
            res.send(result)
        }
    });
     app.get('/tenants/:id',(req,res)=>{
        db.query('SELECT * FROM WHERE id=?');
        [id],
        (err,result)=>{
            if(error){
                return res.status(500).json({message:'unable to fetch'})
                
            }
            if(result ===0){
                res.send('id not exist')
            }
            res.send(result)
        }
    });
const port=8000;
app.get('/',(req,res)=>{
    res.send("database is connected successful ")
});
const propert =[{
    id:1,
    name:"ashllaf",
    phone:"07834",
    age:13,
    password:2222,
},
{
    id:2,
    name:"arafat",
    phone:"07834",
    age:13,
    password:2222,
},



]
app.get('/propert/:id',(req,res)=>{
    const propertId=parseInt(req.params.id);
    const propert = propert.find(p=>p.id===propertId);
    if(!propert){
        res.send("  propert by id not found")
    }
     res.send(propert)
});

app.get('/leases:id',(req,res)=>{
    const leasesId=parseInt(req.params.id);
    const leases= leases.find(l=>l.id===leasesId);
    if(!leases){
        res.send("  leases by id not found")
    }
     res.send(leases)
});

app.get('/tenants:id',(req,res)=>{
    const  tenantsId=parseInt(req.params.id);
    const tenants = tenants.find(t=>t.id===tenantsId);
    if(!tenants){
        res.send("  tenants by id not found")
    }
     res.send(tenants)
});

 app.listen(port,()=>{
        console.log(`app is run on http://localhost:8000`)
});















const express=require("express")

});
const students=[{
    id:1,
    name:"ashllaf",
    phone:"07834",
    age:13,
    password:2222,
},
{
    id:2,
    name:"arafat",
    phone:"079546",
    age:13,
    password:5555,
},
{
    id:3,
    name:"alain",
    password:"235478"
}

]
const rider=[{
    id:1,
    name:"ashllaf",
    age:16,
    phone:"0785",
    motalplate:"RNd345"
},
{
    id:3,
    name:"alain",
    password:"0897",
    age:10,
    motalplate:"RND3405"
}


]
const school=[{
    id:1,
    name:"kdo",
    location:"ruhango"

}]


const driver=[{
    id:4,
    name:"bega",
    password:"342720",
    age:18
}]

app.get('/students',(req,res)=>{
    res.json(students)
})
//get student by id
app.get('/students/:id',(req,res)=>{
    const studentId=parseInt(req.params.id);
    const student = students.find(s=>s.id===studentId);
    if(!student){
        res.send("  student by id not found")
    }
     res.send(student)
});


    app.get('/driver',(req,res)=>{
        res.json(driver)
    })
    app.get('/property/:id',(req,res)=>{
        db.query('SELECT * FROM WHERE id=?');
        [id],
        (err,result)=>{
            if(error){
                return res.status(500).json({message:'unable to fetch'})
                
            }
            if(result ===0){
                res.send('id not exist')
            }
            res.send(result)
        }
    });
    
    
    
    