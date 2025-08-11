create table "dico_query" (
  "id" integer default 0, 
  "id_query" integer not null default 0, 
  "sql_query" text, 
  "ordre_execution" smallint default 0, 
  "commentaire" varchar(255), 
  "nom_query" varchar(100), 
  "type_query" smallint default 0
);



