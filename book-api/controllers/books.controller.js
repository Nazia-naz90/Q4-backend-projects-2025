// Book Controller File
const { eq,sql } = require('drizzle-orm');
const db = require('../db/index');
const bookTable = require('../models/book.model');
const authorTable = require('../models/author.model');


// ------------------ Get ------------------------------
exports.getAllBook = async (req,res)=>{ 
   try {
        const {search,bookId,authorId} = req.query
        let query = db.select().from(bookTable)
        if (search){
        // Search By Title ✅
           query = query.where(sql`to_tsvector('english', ${bookTable.title}) @@ plainto_tsquery('english', ${search})`);
         }
        if (bookId){
             // Search By Book ID ✅
            query = query.where(eq(bookTable.id,bookId))
         }
        if (authorId){
            // Search By Author ID ✅
            query = query.where(eq(bookTable.authorId,authorId))
         }
            const result = await query

            return res.status(200).json({message: "✅ Book Fetched Successfully...!",result:result})
   } catch (error) {
            console.log("🚫❌Error Fetching Books: ", error);
            return res.status(500).json({message:"🚫Error Fetching Books:"})
            
   }
  
}



// ------------------ Create (POST) ------------------------------
exports.createBook = async (req,res) =>{
   try {
        const {title,description,authorId} = req.body
         // Validation
        if (!title || !description || !authorId){
            return res.status(400).json({message: "🚫 title, description, and authorId are missing...!"})
          }
        // Check If Author Exist
        const authorExist = db.select().from(authorTable).where(authorTable.id,authorId).limit(1)

         if (authorExist.length == 0 ){
             return res.status(404).json({message: "🚫 Author not found...!"})
        }

        const result = await db.insert(bookTable).values({
            title,
            description,
            authorId
         }).returning()
   
         return res.status(201).json({message: "✅ Book Created Successfully......!",result:result})

   } catch (error) {
           console.error("❌🚫 Error creating Book....!",error)
           return res.status(500).json({message: "🚫 Book Not Created....!"})
   }
}



// ------------------ UpDate ------------------------------
exports.updateBookById = async (req, res) => {
    try {
          const updateId = req.params.id
          const { title, description, authorId } = req.body
    
         // Build update object with only provided fields
           const updateData = {}
          if (title !== undefined) updateData.title = title
          if (description !== undefined) updateData.description = description
          if (authorId !== undefined) updateData.authorId = authorId
    
          // Check if there's anything to update
          if (Object.keys(updateData).length === 0) {
               return res.status(400).json({ message: "No fields to update!" })
            }
    
         const result = await db
              .update(bookTable)
              .set(updateData)
              .where(eq(bookTable.id, updateId))
              .returning({
                    id: bookTable.id,
                    title: bookTable.title,
                    description: bookTable.description,
                    authorId: bookTable.authorId
                 })
    
            if (!result || result.length === 0) {
                return res.status(404).json({ message: "Book not found!" })
             }
    
            res.json({ message: "Book updated successfully!", book: result[0] })

    } catch (error) {
        console.error("🚫 Error Updating Book....!",error)
        return res.status(500).json({message:"🚫 Error Updating Book...!"})
    }

}



// ------------------ Delete ------------------------------
exports.deleteBookById = async (req,res) =>{
    try {
          const deleteID = req.params.id

          const result = await db.delete(bookTable).where(eq(bookTable.id , deleteID)).returning()

          if (result.length == 0){
             return res.status(404).json({message:"🚫 Books Not Found....!"})
            }

            return res.json({message: "🆑 Book ID has been Deleted successfully...!"})
    } catch (error) {
        console.error("🚫 Error Deleting Book....!",result)
        return res.status(500).json({message: "🚫 Error is Deleting Book....!"})
    }


}
