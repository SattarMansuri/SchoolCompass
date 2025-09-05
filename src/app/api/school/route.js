import { db } from "@/db";
import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request) {
  try {
    console.log("=== API CALL STARTED ===");

    const formData = await request.formData();
    console.log("FormData received");

    // Debug: log all keys and values
    console.log("=== FORM DATA ENTRIES ===");
    for (let [key, value] of formData.entries()) {
      if (value instanceof File) {
        console.log(`File: ${key} - Name: ${value.name}, Size: ${value.size}, Type: ${value.type}`);
      } else {
        console.log(`Field: ${key} - Value: ${value}`);
      }
    }

    // Extract fields
    const name = formData.get("name");
    const address = formData.get("address");
    const city = formData.get("city");
    const state = formData.get("state");
    const contact = formData.get("contact");
    const email_id = formData.get("email_id");
    const imageFile = formData.get("image");

    console.log("=== EXTRACTED VALUES ===");
    console.log("Name:", name);
    console.log("Image File:", imageFile);

    let imagePath = null;

    if (imageFile && imageFile.constructor.name === "File" && imageFile.size > 0) {
      console.log("=== PROCESSING IMAGE ===");

      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      if (!allowedTypes.includes(imageFile.type)) {
        return NextResponse.json(
          { error: "Invalid file type. Only JPG/PNG allowed." },
          { status: 400 }
        );
      }

      const MAX_SIZE = 5 * 1024 * 1024;
      if (imageFile.size > MAX_SIZE) {
        return NextResponse.json(
          { error: "File size exceeds 5MB." },
          { status: 400 }
        );
      }

      // TEMP folder path (writable in deployment)
      const uploadDir = path.join("/tmp", "schoolImages");
      await fs.promises.mkdir(uploadDir, { recursive: true });

      const fileExt = path.extname(imageFile.name) || ".jpg";
      const safeFilename = `${crypto.randomUUID()}${fileExt}`;
      const filePath = path.join(uploadDir, safeFilename);

      const buffer = Buffer.from(await imageFile.arrayBuffer());
      await fs.promises.writeFile(filePath, buffer);

      // Keep the same imagePath for database reference
      imagePath = `/schoolImages/${safeFilename}`;
      console.log("Image saved temporarily at:", filePath);
    } else {
      console.log("No valid image file provided");
    }

    // Insert into database
    const [result] = await db.query(
      `INSERT INTO school (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, address, city, state, contact, imagePath, email_id]
    );

    console.log("=== SUCCESS === Insert ID:", result.insertId);

    return NextResponse.json(
      {
        success: true,
        id: result.insertId,
        message: "School added successfully!",
        imagePath,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("=== API ERROR ===", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
