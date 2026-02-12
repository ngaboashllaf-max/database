const express=require("express");
const app= express();
const mysql = require("mysql2");

const db= mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'propertymanagement'
});

db.connect(err => {
    if (err) {
        console.error('not connected', err);
        return;
    }
    console.log('db connected');
});

app.get('/property',(req,res)=>{
    db.query('SELECT * FROM property' ,(err,result)=>{
        if(err){
            return res.status(500).json({message:'no data'});
        }
        res.send(result);
    });
}); 
const port=7000;
app.get('/',(req,res)=>{
    res.send("welcome  to database connection")
});
app.get('/property/:id',(req,res)=>{
    const pro_id=parseInt(req.params.id);
    const propert = propert.find(p=>p.id===pro_id);
    if(!propert){
        res.send("  propert by id not found")
    }
     res.send(propert)
});
app.get('/tenants',(req,res)=>{
    db.query('SELECT * FROM tenants' ,(err,result)=>{
        if(err){
            return res.status(500).json({message:'no data'});
        }
        res.send(result);
    });
});
app.get('/',(req,res)=>{
    res.send("welcome  to database connection")
});

app.get('/leases2',(req,res)=>{
    const sql ="SELECT * FROM leases";
    db.query(sql,(err,result)=>{
        if(err){
            return res.status(500).json(err);
        }
        res.json(result);
    });
});


app.get('/leases2/:id',(req,res)=>{
    const id=req.params.id;
    const sql ='SELECT * FROM tenants WHERE id=?';
    db.query(sql,[id],(err,result)=>{
        if(err){
            return res.status(500).json(err);
        }
        if(result.length ===0){
            return res.status(404).json({message:"user not found"});
        }
        res.json(result[0]);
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
app.get('/leases/:id',(req,res)=>{
    const leasesId=parseInt(req.params.id);
    const leases = leases.find(p=>p.id===leasesId);
    if(!leases){
        res.send("  propert by id not found")
    }
     res.send(leases)
});
app.get('/leases2',(req,res)=>{
    const sql ="SELECT * FROM leases";
    db.query(sql,(err,result)=>{
        if(err){
            return res.status(500).json(err);
        }
        res.json(result);
    });
});


app.get('/leases2/:id',(req,res)=>{
    const id=req.params.id;
    const sql ='SELECT * FROM tenants WHERE id=?';
    db.query(sql,[id],(err,result)=>{
        if(err){
            return res.status(500).json(err);
        }
        if(result.length ===0){
            return res.status(404).json({message:"user not found"});
        }
        res.json(result[0]);
    });
});
app.get('/tenants',(req,res)=>{
    db.query('SELECT * FROM leases' ,(err,result)=>{
        if(err){
            return res.status(500).json({message:'no data'});
        }
        res.send(result);
    });
} );
app.get('/tenants/:id',(req,res)=>{
    const tenantsId=parseInt(req.params.id);
    const tenants= tenants.find(p=>p.id===tenantsId);
    if(!leases){
        res.send("  propert by id not found")
    }
     res.send(tenant)
});
 app.listen(port,()=>{
        console.log(`app is run on http://localhost:7000`)
});
ex