import { supabase } from "../config/supabaseClient.js";

export async function listarSolicitudes() {
  const { data, error } = await supabase
    .from("compras_solicitudes")
    .select(`
      id,
      codigo,
      solicitante_nombre,
      solicitante_area,
      estado,
      created_at,
      proveedores:proveedor_id (nombre)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al listar solicitudes:", error);
    throw error;
  }

  return data;
}

export async function crearSolicitud(payload) {
  const { data, error } = await supabase
    .from("compras_solicitudes")
    .insert(payload)
    .select()
    .single();

  if (error) {
    console.error("Error al crear solicitud:", error);
    throw error;
  }

  return data;
}
