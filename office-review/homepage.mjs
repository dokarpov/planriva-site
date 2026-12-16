import * as React from "react";
const PREVIEW_URL = new URL("./office-preview.svg", import.meta.url).href;
const nextPaint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const useIsStaticRenderer = () => false;
const SOURCE_GL = "https://framerusercontent.com/assets/JSA1OU9Nk1DlHNtJeizKlGRk.glb";
const SOURCE_PACKED = "https://framerusercontent.com/assets/bQpvdTmGjx0esDmG9Xh22xtXYw.gz";
async function loadBuilding(loader,url,signal){
 if(url===SOURCE_GL && typeof DecompressionStream==="function"){
  const timeout=new AbortController();
  const cancel=()=>timeout.abort();
  signal?.addEventListener("abort",cancel,{once:true});
  if(signal?.aborted)timeout.abort();
  const clock=setTimeout(cancel,12000);
  try{
   const response=await fetch(SOURCE_PACKED,{signal:timeout.signal});
   if(!response.ok)throw Error("Compressed model unavailable");
   let buffer=await response.arrayBuffer();
   let header=new Uint8Array(buffer,0,Math.min(4,buffer.byteLength));
   if(header[0]===31&&header[1]===139){
    const stream=new Blob([buffer]).stream().pipeThrough(new DecompressionStream("gzip"));
    buffer=await new Response(stream).arrayBuffer();
    header=new Uint8Array(buffer,0,Math.min(4,buffer.byteLength));
   }
   if(buffer.byteLength!==14047156||String.fromCharCode(...header)!=="glTF")throw Error("Compressed geometry integrity check failed");
   if(signal?.aborted)throw new DOMException("Aborted","AbortError");
   return await loader.parseAsync(buffer,new URL(".",url).href);
  }catch(e){if(signal?.aborted)throw e;console.warn("Compressed asset unavailable; using original model",e);}
  finally{clearTimeout(clock);signal?.removeEventListener("abort",cancel);}
 }
 if(signal?.aborted)throw new DOMException("Aborted","AbortError");
 return loader.loadAsync(url);
}
const SOURCE_VIEW = "https://github.com/RWTH-E3D/DigitalHub";
const DH = { "elements": 555, "context": ["3LJODRGPbDdfXHXShFL9C7", "3LJODRGPbDdfXHXShFL8ox", "3LJODRGPbDdfXHXShFL93W", "3A8hY1UoD7JhnLeZeDyUs3", "3A8hY1UoD7JhnLeZeDyU2I", "3A8hY1UoD7JhnLeZeDyU4B", "3A8hY1UoD7JhnLeZeDyUGB", "3A8hY1UoD7JhnLeZeDyUIv", "3A8hY1UoD7JhnLeZeDyUIn", "3A8hY1UoD7JhnLeZeDyUI9", "3A8hY1UoD7JhnLeZeDyUI7", "3A8hY1UoD7JhnLeZeDyUIV", "3A8hY1UoD7JhnLeZeDyUIN", "3A8hY1UoD7JhnLeZeDyULl", "3A8hY1UoD7JhnLeZeDyULd", "3A8hY1UoD7JhnLeZeDyUL$", "3A8hY1UoD7JhnLeZeDyULt", "3A8hY1UoD7JhnLeZeDyUL9", "3A8hY1UoD7JhnLeZeDyUL1", "3A8hY1UoD7JhnLeZeDyUKq", "3A8hY1UoD7JhnLeZeDyUKr", "3A8hY1UoD7JhnLeZeDyUKA", "3A8hY1UoD7JhnLeZeDyUKB", "3A8hY1UoD7JhnLeZeDyUK8", "3A8hY1UoD7JhnLeZeDyUK9", "3A8hY1UoD7JhnLeZeDyUKE", "3A8hY1UoD7JhnLeZeDyUKF", "3A8hY1UoD7JhnLeZeDyUKC", "3A8hY1UoD7JhnLeZeDyUKD", "3A8hY1UoD7JhnLeZeDyUK2", "3A8hY1UoD7JhnLeZeDyUK3", "3A8hY1UoD7JhnLeZeDyUK0", "3A8hY1UoD7JhnLeZeDyPpR", "3A8hY1UoD7JhnLeZeDyPoR", "3A8hY1UoD7JhnLeZeDyPrl", "3A8hY1UoD7JhnLeZeDyPrn", "3A8hY1UoD7JhnLeZeDyPr9", "3A8hY1UoD7JhnLeZeDyPr1", "3A8hY1UoD7JhnLeZeDyPrP", "3A8hY1UoD7JhnLeZeDyPrH", "3A8hY1UoD7JhnLeZeDyPqf", "3A8hY1UoD7JhnLeZeDyPqX", "3A8hY1UoD7JhnLeZeDyPqv", "3A8hY1UoD7JhnLeZeDyPqn", "3A8hY1UoD7JhnLeZeDyPq9", "3A8hY1UoD7JhnLeZeDyPq1", "3A8hY1UoD7JhnLeZeDyPqP", "3A8hY1UoD7JhnLeZeDyPqH", "3A8hY1UoD7JhnLeZeDyPtf", "3A8hY1UoD7JhnLeZeDyPtX", "3A8hY1UoD7JhnLeZeDyPtv", "3A8hY1UoD7JhnLeZeDyPtn", "3A8hY1UoD7JhnLeZeDyPt9", "3A8hY1UoD7JhnLeZeDyPt1", "3A8hY1UoD7JhnLeZeDyPtP", "3A8hY1UoD7JhnLeZeDyPtH", "3A8hY1UoD7JhnLeZeDyPsf", "3A8hY1UoD7JhnLeZeDyPsX", "3A8hY1UoD7JhnLeZeDyPsv", "3A8hY1UoD7JhnLeZeDyPsn", "3A8hY1UoD7JhnLeZeDyPs9", "3A8hY1UoD7JhnLeZeDyPs1", "3A8hY1UoD7JhnLeZeDyPsP", "3A8hY1UoD7JhnLeZeDyPsH", "3A8hY1UoD7JhnLeZeDyP9h", "3A8hY1UoD7JhnLeZeDyP9j", "3A8hY1UoD7JhnLeZeDyP9b", "3A8hY1UoD7JhnLeZeDyP9z", "3A8hY1UoD7JhnLeZeDyP8o", "3A8hY1UoD7JhnLeZeDyP8A", "3A8hY1UoD7JhnLeZeDyP82", "3A8hY1UoD7JhnLeZeDyP8Q", "3A8hY1UoD7JhnLeZeDyPRy", "3A8hY1UoD7JhnLeZeDyPTI", "3A8hY1UoD7JhnLeZeDyPS4", "3A8hY1UoD7JhnLeZeDyPVF", "3A8hY1UoD7JhnLeZeDyPV7", "3A8hY1UoD7JhnLeZeDyPVV", "3A8hY1UoD7JhnLeZeDyPUs", "3A8hY1UoD7JhnLeZeDyOSj", "3A8hY1UoD7JhnLeZeDyRbr", "3A8hY1UoD7JhnLeZeDyRyE", "3A8hY1UoD7JhnLeZeDyRyL", "3A8hY1UoD7JhnLeZeDyR$i", "3A8hY1UoD7JhnLeZeDyR$_", "3A8hY1UoD7JhnLeZeDyR$F", "3A8hY1UoD7JhnLeZeDyR$V", "3A8hY1UoD7JhnLeZeDyR$M", "3A8hY1UoD7JhnLeZeDyR_j", "3A8hY1UoD7JhnLeZeDyR_x", "3A8hY1UoD7JhnLeZeDyR_E", "3A8hY1UoD7JhnLeZeDyR_3", "3A8hY1UoD7JhnLeZeDyR_S", "3A8hY1UoD7JhnLeZeDyRna", "3A8hY1UoD7JhnLeZeDyRnB", "3A8hY1UoD7JhnLeZeDyRnK", "3A8hY1UoD7JhnLeZeDyRnL", "3A8hY1UoD7JhnLeZeDyRmj", "3A8hY1UoD7JhnLeZeDyRmY", "3A8hY1UoD7JhnLeZeDyRma", "3A8hY1UoD7JhnLeZeDyRmb", "3A8hY1UoD7JhnLeZeDyRmz", "3A8hY1UoD7JhnLeZeDyRmo", "3A8hY1UoD7JhnLeZeDyRm8", "3A8hY1UoD7JhnLeZeDyRm9", "3A8hY1UoD7JhnLeZeDyRm1", "3A8hY1UoD7JhnLeZeDyRm6", "3A8hY1UoD7JhnLeZeDyRmU", "3A8hY1UoD7JhnLeZeDyRmV", "3A8hY1UoD7JhnLeZeDyRmH", "3A8hY1UoD7JhnLeZeDyRmM", "3A8hY1UoD7JhnLeZeDyRpk", "3A8hY1UoD7JhnLeZeDyRpl", "3A8hY1UoD7JhnLeZeDyRpb", "3A8hY1UoD7JhnLeZeDyRpw", "3A8hY1UoD7JhnLeZeDyRpo", "3A8hY1UoD7JhnLeZeDyRpp", "3A8hY1UoD7JhnLeZeDyRpB", "3A8hY1UoD7JhnLeZeDyRp8", "3A8hY1UoD7JhnLeZeDyR7S", "3A8hY1UoD7JhnLeZeDyRPg", "3A8hY1UoD7JhnLeZeDyRTf", "3A8hY1UoD7JhnLeZeDyRTB", "3A8hY1UoD7JhnLeZeDyRTL", "3A8hY1UoD7JhnLeZeDyQXy", "3A8hY1UoD7JhnLeZeDyQWN", "3A8hY1UoD7JhnLeZeDyQc9", "3A8hY1UoD7JhnLeZeDyQ$j", "3A8hY1UoD7JhnLeZeDyQ_g", "3A8hY1UoD7JhnLeZeDyQ_7", "3A8hY1UoD7JhnLeZeDyQm8", "3A8hY1UoD7JhnLeZeDyQpf", "3A8hY1UoD7JhnLeZeDyQqa", "3A8hY1UoD7JhnLeZeDyQqy", "3A8hY1UoD7JhnLeZeDyQqq", "3A8hY1UoD7JhnLeZeDyQqC", "3A8hY1UoD7JhnLeZeDyQq4", "3A8hY1UoD7JhnLeZeDyQqI", "3A8hY1UoD7JhnLeZeDyQtg", "3A8hY1UoD7JhnLeZeDyQtY", "3A8hY1UoD7JhnLeZeDyQtw", "3A8hY1UoD7JhnLeZeDyQto", "0P898JVsX6VQGfAj0lC8$w", "0P898JVsX6VQGfAj0lC8yl", "0P898JVsX6VQGfAj0lC8zP", "0P898JVsX6VQGfAj0lC8z9", "0P898JVsX6VQGfAj0lC8zv", "0P898JVsX6VQGfAj0lC8zf", "0P898JVsX6VQGfAj0lC8wV", "0P898JVsX6VQGfAj0lC8w9"], "frame": ["23Np8uMAvEN9H6Ds49debS", "23Np8uMAvEN9H6Ds49dea4", "23Np8uMAvEN9H6Ds49deZx", "23Np8uMAvEN9H6Ds49de77", "23Np8uMAvEN9H6Ds49de4U", "23Np8uMAvEN9H6Ds49de3t", "23Np8uMAvEN9H6Ds49de1S", "23Np8uMAvEN9H6Ds49dh$Z", "23Np8uMAvEN9H6Ds49dh_f", "23Np8uMAvEN9H6Ds49dhzi", "23Np8uMAvEN9H6Ds49dhyz", "23Np8uMAvEN9H6Ds49dhxn", "23Np8uMAvEN9H6Ds49dhw1", "23Np8uMAvEN9H6Ds49dhvA", "23Np8uMAvEN9H6Ds49dhvb", "23Np8uMAvEN9H6Ds49djm8", "0YVU7tDBX86u6UVVsSmdxf", "0YVU7tDBX86u6UVVsSmdxc", "0YVU7tDBX86u6UVVsSmdxd", "0YVU7tDBX86u6UVVsSmdxa", "0YVU7tDBX86u6UVVsSmdxb", "0YVU7tDBX86u6UVVsSmdxY", "0YVU7tDBX86u6UVVsSmdxZ", "0YVU7tDBX86u6UVVsSmdxW", "0YVU7tDBX86u6UVVsSmdwF", "0YVU7tDBX86u6UVVsSmdwC", "0YVU7tDBX86u6UVVsSmdwT", "0YVU7tDBX86u6UVVsSmdwR", "0YVU7tDBX86u6UVVsSmdwO", "0YVU7tDBX86u6UVVsSmdwP", "0YVU7tDBX86u6UVVsSmdwM", "0YVU7tDBX86u6UVVsSmdwN", "0YVU7tDBX86u6UVVsSmdwK", "0YVU7tDBX86u6UVVsSmdwI", "0YVU7tDBX86u6UVVsSmdwJ", "0YVU7tDBX86u6UVVsSmdwG", "0YVU7tDBX86u6UVVsSmdwH", "0YVU7tDBX86u6UVVsSmdus", "0YVU7tDBX86u6UVVsSmdsy", "3LF03GdXv2GhSTK1xTZzXp", "3LF03GdXv2GhSTK1xTZzXy", "3LF03GdXv2GhSTK1xTZzXz", "3LF03GdXv2GhSTK1xTZzX_", "3LF03GdXv2GhSTK1xTZzX$", "3LF03GdXv2GhSTK1xTZzXu", "3LF03GdXv2GhSTK1xTZzXv", "3LF03GdXv2GhSTK1xTZzXw", "3LF03GdXv2GhSTK1xTZzXf", "3LF03GdXv2GhSTK1xTZzXg", "3LF03GdXv2GhSTK1xTZzXP", "3LF03GdXv2GhSTK1xTZzXR", "3LF03GdXv2GhSTK1xTZzX4", "3LF03GdXv2GhSTK1xTZzX5", "3LF03GdXv2GhSTK1xTZzX6", "3LF03GdXv2GhSTK1xTZzX7", "3LF03GdXv2GhSTK1xTZzX0", "3LF03GdXv2GhSTK1xTZzX2", "3LF03GdXv2GhSTK1xTZzX3", "3LF03GdXv2GhSTK1xTZzXC", "3LF03GdXv2GhSTK1xTZzXD", "3LF03GdXv2GhSTK1xTZzYr", "3LF03GdXv2GhSTK1xTZzYs", "3LJODRGPbDdfXHXShFLBoR", "3LJODRGPbDdfXHXShFLBq$", "3LJODRGPbDdfXHXShFL894", "3LJODRGPbDdfXHXShFL88B", "3LJODRGPbDdfXHXShFL8Bf", "3LJODRGPbDdfXHXShFL8Af", "3LJODRGPbDdfXHXShFL8AW", "3LJODRGPbDdfXHXShFL8Z_", "3LJODRGPbDdfXHXShFL8bG", "12bPoIwbv0tBGfPfnvCUEu", "12bPoIwbv0tBGfPfnvCUCC", "12bPoIwbv0tBGfPfnvCUAC", "12bPoIwbv0tBGfPfnvCUBy", "12bPoIwbv0tBGfPfnvCUsN", "12bPoIwbv0tBGfPfnvCUq4", "12bPoIwbv0tBGfPfnvCUpY", "12bPoIwbv0tBGfPfnvCUnr", "12bPoIwbv0tBGfPfnvCU$y", "12bPoIwbv0tBGfPfnvCUz$", "12bPoIwbv0tBGfPfnvCUc2", "12bPoIwbv0tBGfPfnvCUau", "12bPoIwbv0tBGfPfnvCUYu", "12bPoIwbv0tBGfPfnvCUW2", "1r5xKKzLz189TWIyVJV5GH", "09DVD6VyjAQPA6lucynkDP", "03fYK2KZb9bQXMSPptFXFB", "03fYK2KZb9bQXMSPptFXCr", "03fYK2KZb9bQXMSPptFYo3", "03fYK2KZb9bQXMSPptFYpo", "03fYK2KZb9bQXMSPptFYmw", "03fYK2KZb9bQXMSPptFYnx", "03fYK2KZb9bQXMSPptFYxY", "03fYK2KZb9bQXMSPptFY_S", "03fYK2KZb9bQXMSPptFY$z", "03fYK2KZb9bQXMSPptFYXl", "03fYK2KZb9bQXMSPptFYaq", "03fYK2KZb9bQXMSPptFY1$", "03fYK2KZb9bQXMSPptFY7U", "03fYK2KZb9bQXMSPptFY5w", "03fYK2KZb9bQXMSPptFYAq", "03fYK2KZb9bQXMSPptFYEh", "03fYK2KZb9bQXMSPptFYCJ", "03fYK2KZb9bQXMSPptFZoD", "03fYK2KZb9bQXMSPptFZp7", "03fYK2KZb9bQXMSPptFZmN", "03fYK2KZb9bQXMSPptFZnj", "03fYK2KZb9bQXMSPptFZta", "03fYK2KZb9bQXMSPptFZr2", "03fYK2KZb9bQXMSPptFZwz", "03fYK2KZb9bQXMSPptFZu4", "03fYK2KZb9bQXMSPptFZvz", "03fYK2KZb9bQXMSPptFZ_p", "03fYK2KZb9bQXMSPptFZzD", "03fYK2KZb9bQXMSPptFZYQ", "03fYK2KZb9bQXMSPptFZZe", "03fYK2KZb9bQXMSPptFZXx", "1oTOc$LbLC8Ob8HP$$4q5s", "0N58olkxr7Mww1RX8p2dY1", "0N58olkxr7Mww1RX8p2d$g", "0N58olkxr7Mww1RX8p2dvU", "0N58olkxr7Mww1RX8p2dt_", "0N58olkxr7Mww1RX8p2dsI", "0N58olkxr7Mww1RX8p2dmh", "0N58olkxr7Mww1RX8p2cFX", "0N58olkxr7Mww1RX8p2cEY", "0N58olkxr7Mww1RX8p2c8Q", "0N58olkxr7Mww1RX8p2cA8", "0N58olkxr7Mww1RX8p2c50", "0N58olkxr7Mww1RX8p2c4G", "279opIq2rEtREtELGBVxM6", "279opIq2rEtREtELGBVxSS", "279opIq2rEtREtELGBVx3T", "279opIq2rEtREtELGBVxBs", "0CWDnGbzX4Sf1BesL9Tj2L", "0CWDnGbzX4Sf1BesL9TjCD", "0CWDnGbzX4Sf1BesL9TjFo", "0CWDnGbzX4Sf1BesL9Tj9B", "3POx7FYsP3ahzOj_4LrJA4", "3POx7FYsP3ahzOj_4LrJBW", "3POx7FYsP3ahzOj_4LrJ9X", "1hZK0DPVLAZv0RcYBdvncq", "1hZK0DPVLAZv0RcYBdvnyA", "1f8xgw5JXATObUegeSYZe0", "1f8xgw5JXATObUegeSYZkC", "1f8xgw5JXATObUegeSYZl2", "1f8xgw5JXATObUegeSYZ$C", "1f8xgw5JXATObUegeSYZ$q", "1f8xgw5JXATObUegeSYZBU", "1f8xgw5JXATObUegeSYdAd", "1f8xgw5JXATObUegeSYdCA", "1f8xgw5JXATObUegeSYdES", "1f8xgw5JXATObUegeSYdTC", "3QqcDduqPAKPdXx7VmKQNh", "3QqcDduqPAKPdXx7VmKQMr", "3QqcDduqPAKPdXx7VmKQHt", "3QqcDduqPAKPdXx7VmKQJ3", "1DnXIsP9rDi8TggM6J4GJu", "1DnXIsP9rDi8TggM6J4G8J", "1DnXIsP9rDi8TggM6J4G7S", "1DnXIsP9rDi8TggM6J4G3X", "1DnXIsP9rDi8TggM6J4G2x", "1DnXIsP9rDi8TggM6J4Gvl", "1DnXIsP9rDi8TggM6J4Guu", "1DnXIsP9rDi8TggM6J4GnJ", "1DnXIsP9rDi8TggM6J4GkL", "1DnXIsP9rDi8TggM6J4GiX", "1DnXIsP9rDi8TggM6J4Ggf", "1DnXIsP9rDi8TggM6J4Ge3", "1DnXIsP9rDi8TggM6J4GdI", "1DnXIsP9rDi8TggM6J4Gbq", "0qHt$K$J1CDgKrHmzIgblS", "0qHt$K$J1CDgKrHmzIgbH7", "0qHt$K$J1CDgKrHmzIgbHZ", "0qHt$K$J1CDgKrHmzIgb7t", "0qHt$K$J1CDgKrHmzIgb9L", "0qHt$K$J1CDgKrHmzIgb8B"], "storeys": [["B01_OKRD", -3.37], ["E00_OKRD", -0.15], ["E01_OKRD", 3.75]], "issues": [{ "id": "fire-doors", "title": "Escape-route doors without a fire rating", "storey": null, "detail": "6 doors open onto stairs and escape corridors and carry no fire rating. Without it they drop out of the fire-safety door schedule.", "property": "Pset_DoorCommon.FireRating", "found": "6 of 64 doors", "value": "Not set", "proposal": "Request the rating from the fire-safety concept and write it to these doors.", "action": "Record clarification", "focus": ["0YVU7tDBX86u6UVVsSmdwl", "0YVU7tDBX86u6UVVsSmdsz", "3LF03GdXv2GhSTK1xTZzXF", "3LF03GdXv2GhSTK1xTZzYt", "3LJODRGPbDdfXHXShFLBtR", "3LJODRGPbDdfXHXShFLBtN"], "all": [], "allClass": "IfcDoor" }, { "id": "door-reference", "title": "Door without a type reference", "detail": "One door has no reference, so the door schedule skips it. The 15 doors of the same type are all referenced DL - 1000 x 2000.", "property": "Pset_DoorCommon.Reference", "found": "1 door", "value": "Not set", "proposal": "Set Reference to DL - 1000 x 2000, as on the 15 doors of the same type.", "action": "Review proposal", "focus": ["03fYK2KZb9bQXMSPptFYPu"], "all": ["03fYK2KZb9bQXMSPptFYPu"] }, { "id": "stair-walls", "title": "Stair-core walls without a fire rating", "detail": "22 walls enclose the two stair cores and carry no fire rating. None of the 178 walls in the model has one.", "property": "Pset_WallCommon.FireRating", "found": "22 of 178 walls", "value": "Not set", "proposal": "Request the required rating and write it to the stair-core walls first.", "action": "Record clarification", "focus": ["23Np8uMAvEN9H6Ds49debS", "23Np8uMAvEN9H6Ds49deZx", "23Np8uMAvEN9H6Ds49djm8", "0YVU7tDBX86u6UVVsSmdxf", "0YVU7tDBX86u6UVVsSmdxc", "0YVU7tDBX86u6UVVsSmdxb", "0YVU7tDBX86u6UVVsSmdxY", "0YVU7tDBX86u6UVVsSmdwF", "0YVU7tDBX86u6UVVsSmdwO", "0YVU7tDBX86u6UVVsSmdwK", "0YVU7tDBX86u6UVVsSmdwI", "0YVU7tDBX86u6UVVsSmdwJ", "3LF03GdXv2GhSTK1xTZzXp", "3LF03GdXv2GhSTK1xTZzXy", "3LF03GdXv2GhSTK1xTZzX$", "3LF03GdXv2GhSTK1xTZzXu", "3LF03GdXv2GhSTK1xTZzXf", "3LF03GdXv2GhSTK1xTZzX4", "3LF03GdXv2GhSTK1xTZzX0", "3LF03GdXv2GhSTK1xTZzX2", "3LF03GdXv2GhSTK1xTZzX3", "3LJODRGPbDdfXHXShFLBoR"], "all": [], "allClass": "IfcWall" }, { "id": "site-objects", "title": "Site objects counted as building elements", "detail": "150 site objects (26 parking bays, 22 trees, 13 EV chargers and more) sit in a building storey as generic proxies and enter the building quantities.", "property": "IfcBuildingElementProxy", "found": "150 objects", "value": "Ground floor", "proposal": "Move them to the site and classify them by type, so quantities count only the building.", "action": "Review proposal", "focus": ["3A8hY1UoD7JhnLeZeDyRbr", "3A8hY1UoD7JhnLeZeDyRnK", "3A8hY1UoD7JhnLeZeDyRmj", "3A8hY1UoD7JhnLeZeDyRma", "3A8hY1UoD7JhnLeZeDyRmz", "3A8hY1UoD7JhnLeZeDyRm8", "3A8hY1UoD7JhnLeZeDyRm1", "3A8hY1UoD7JhnLeZeDyRmU", "3A8hY1UoD7JhnLeZeDyRmH", "3A8hY1UoD7JhnLeZeDyRpk", "3A8hY1UoD7JhnLeZeDyRpb", "3A8hY1UoD7JhnLeZeDyRpo", "3A8hY1UoD7JhnLeZeDyRpB", "3A8hY1UoD7JhnLeZeDyUGB", "3A8hY1UoD7JhnLeZeDyUIv", "3A8hY1UoD7JhnLeZeDyUIn", "3A8hY1UoD7JhnLeZeDyUI9", "3A8hY1UoD7JhnLeZeDyUI7", "3A8hY1UoD7JhnLeZeDyUIV", "3A8hY1UoD7JhnLeZeDyUIN", "3A8hY1UoD7JhnLeZeDyULl", "3A8hY1UoD7JhnLeZeDyULd", "3A8hY1UoD7JhnLeZeDyUL$"], "all": [], "allContext": true }], "spaces": [{ "no": "1-19", "name": "Stair", "usage": "circulation", "storey": "E00_OKRD", "y": -0.15, "area": 11.2, "label": [15.52, -16.03], "poly": [[14.13, -18.29], [15.62, -18.29], [15.63, -17.94], [16.92, -17.94], [16.92, -14.13], [14.13, -14.13]] }, { "no": "301", "name": "Shaft", "usage": "service", "storey": "E00_OKRD", "y": -0.37, "area": 4, "label": [20.1, -16.81], "poly": [[19.33, -15.53], [19.33, -18.1], [20.87, -18.1], [20.87, -15.53]] }, { "no": "302", "name": "Shaft", "usage": "service", "storey": "E00_OKRD", "y": -0.37, "area": 4.5, "label": [19, -14.72], "poly": [[17.13, -15.32], [20.87, -15.32], [20.87, -14.13], [17.13, -14.13]] }, { "no": "1-20", "name": "Escape corridor", "usage": "circulation", "storey": "E00_OKRD", "y": 0, "area": 7.9, "label": [10.5, -18.89], "poly": [[7.13, -18.3], [7.13, -19.47], [13.87, -19.47], [13.87, -18.3]] }, { "no": "1-17", "name": "Stair", "usage": "circulation", "storey": "E00_OKRD", "y": -0.15, "area": 11.2, "label": [61.47, -16.03], "poly": [[60.08, -17.94], [61.37, -17.94], [61.38, -18.29], [62.87, -18.29], [62.87, -14.13], [60.08, -14.13]] }, { "no": "402", "name": "Shaft", "usage": "service", "storey": "E00_OKRD", "y": -0.37, "area": 4.5, "label": [58, -14.72], "poly": [[56.13, -14.13], [56.13, -15.32], [59.87, -15.32], [59.87, -14.13]] }, { "no": "400", "name": "Lift", "usage": "circulation", "storey": "E00_OKRD", "y": -3.37, "area": 5.1, "label": [58.88, -16.81], "poly": [[57.88, -15.53], [57.88, -18.1], [59.87, -18.1], [59.87, -15.53]] }, { "no": "401", "name": "Shaft", "usage": "service", "storey": "E00_OKRD", "y": -0.37, "area": 4, "label": [56.9, -16.81], "poly": [[56.13, -18.1], [57.67, -18.1], [57.67, -15.53], [56.13, -15.53]] }, { "no": "1-18", "name": "Escape corridor", "usage": "circulation", "storey": "E00_OKRD", "y": 0, "area": 7.9, "label": [66.5, -18.89], "poly": [[63.13, -18.3], [63.13, -19.47], [69.87, -19.47], [69.87, -18.3]] }, { "no": "1-4", "name": "Group office 1", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 36.9, "label": [10.53, -23.76], "poly": [[7.13, -21.05], [7.13, -26.47], [13.92, -26.47], [13.92, -21.05]] }, { "no": "1-5", "name": "Group office 2", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 37.2, "label": [17.5, -23.76], "poly": [[14.08, -26.47], [20.92, -26.47], [20.92, -21.05], [14.08, -21.05]] }, { "no": "1-6", "name": "Group office 3", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 37.2, "label": [24.5, -23.76], "poly": [[21.08, -26.47], [27.92, -26.47], [27.92, -21.05], [21.08, -21.05]] }, { "no": "1-7", "name": "Open workspace", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 113.2, "label": [38.5, -23.76], "poly": [[28.08, -21.05], [28.08, -26.47], [48.92, -26.47], [48.92, -21.05]] }, { "no": "1-8", "name": "Group office 4", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 37.2, "label": [52.5, -23.76], "poly": [[49.08, -26.47], [55.92, -26.47], [55.92, -21.05], [49.08, -21.05]] }, { "no": "1-10", "name": "Group office 6", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 36.9, "label": [66.48, -23.76], "poly": [[63.08, -21.05], [63.08, -26.47], [69.87, -26.47], [69.87, -21.05]] }, { "no": "1-9", "name": "Group office 5", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 37.2, "label": [59.5, -23.76], "poly": [[56.08, -26.47], [62.92, -26.47], [62.92, -21.05], [56.08, -21.05]] }, { "no": "1-11", "name": "VR/AR lab", "usage": "work", "storey": "E00_OKRD", "y": 0, "area": 74.1, "label": [66.5, -12.61], "poly": [[63.13, -7.13], [63.13, -18.1], [69.87, -18.1], [69.87, -7.13]] }, { "no": "1-12", "name": "Event room", "usage": "social", "storey": "E00_OKRD", "y": 0, "area": 76.5, "label": [56.02, -9.88], "poly": [[49.08, -12.63], [62.97, -12.63], [62.97, -7.13], [49.08, -7.13]] }, { "no": "1-2", "name": "Cafeteria", "usage": "social", "storey": "E00_OKRD", "y": 0, "area": 114.5, "label": [17.53, -9.88], "poly": [[7.13, -7.13], [7.13, -12.63], [27.92, -12.63], [27.92, -7.13]] }, { "no": "1-3", "name": "Kitchen", "usage": "social", "storey": "E00_OKRD", "y": 0, "area": 35.9, "label": [10.5, -15.44], "poly": [[7.13, -18.1], [13.87, -18.1], [13.87, -12.78], [7.13, -12.78]] }, { "no": "1-1", "name": "Entrance", "usage": "circulation", "storey": "E00_OKRD", "y": 0, "area": 383.8, "label": [38.5, -14], "poly": [[7.13, -19.73], [7.13, -20.9], [69.87, -20.9], [69.87, -19.73], [50.33, -19.72], [50.33, -13.88], [62.97, -13.87], [62.97, -12.78], [48.93, -12.78], [48.92, -7.12], [34.51, -7.12], [34.5, -7], [28.5, -7], [28.49, -7.12], [28.08, -7.13], [28.07, -12.78], [14.03, -12.78], [14.03, -13.87], [26.69, -13.88], [26.7, -19.72]] }, { "no": "1-15", "name": "WC", "usage": "wet", "storey": "E00_OKRD", "y": 0, "area": 14.2, "label": [22.89, -18.18], "poly": [[21.13, -18.65], [22.93, -18.66], [22.92, -18.72], [21.13, -18.73], [21.13, -19.57], [26.55, -19.57], [26.55, -16.88], [24.75, -16.88], [24.75, -18.57], [24.66, -18.57], [24.65, -16.88], [22.97, -16.87], [22.96, -16.95], [22.9, -16.95], [22.89, -16.87], [21.13, -16.88], [21.13, -17.72], [22.92, -17.72], [22.93, -17.79], [21.13, -17.8]] }, { "no": "1-16", "name": "WC", "usage": "wet", "storey": "E00_OKRD", "y": 0, "area": 13, "label": [23.42, -15.75], "poly": [[21.13, -16.47], [22.12, -16.47], [22.13, -14.81], [22.19, -14.8], [22.2, -16.47], [24.65, -16.47], [24.65, -15.03], [24.74, -15.02], [24.75, -16.47], [26.55, -16.47], [26.55, -14.03], [21.13, -14.03]] }, { "no": "14", "name": "WC", "usage": "wet", "storey": "E00_OKRD", "y": 0, "area": 13, "label": [53.59, -15.75], "poly": [[50.48, -14.03], [50.48, -16.47], [52.27, -16.47], [52.28, -15.03], [52.36, -15.02], [52.38, -16.47], [54.8, -16.47], [54.81, -14.8], [54.88, -14.81], [54.88, -16.47], [55.87, -16.47], [55.87, -14.03]] }, { "no": "13", "name": "WC", "usage": "wet", "storey": "E00_OKRD", "y": 0, "area": 14.2, "label": [54.12, -18.18], "poly": [[50.48, -16.88], [50.48, -19.57], [55.87, -19.57], [55.87, -18.73], [54.08, -18.72], [54.07, -18.66], [55.87, -18.65], [55.87, -17.8], [54.07, -17.79], [54.08, -17.72], [55.87, -17.72], [55.87, -16.88], [54.11, -16.87], [54.1, -16.95], [54.04, -16.95], [54.03, -16.87], [52.38, -16.88], [52.36, -18.57], [52.28, -18.57], [52.27, -16.88]] }, { "no": "0-12", "name": "Stair", "usage": "circulation", "storey": "B01_OKRD", "y": -3.37, "area": 19.8, "label": [15.53, -16.21], "poly": [[14.13, -14.13], [14.13, -19.5], [20.87, -19.5], [20.87, -18.3], [16.93, -18.3], [16.92, -14.13]] }, { "no": "0-10", "name": "Ventilation plant", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 206.4, "label": [38.5, -16.71], "poly": [[17.13, -14.13], [17.13, -15.32], [19.32, -15.33], [19.33, -18.1], [21.12, -18.1], [21.13, -19.5], [55.87, -19.5], [55.88, -18.1], [57.67, -18.1], [57.68, -15.33], [59.88, -15.32], [59.87, -14.12]] }, { "no": "0-11", "name": "Stair", "usage": "circulation", "storey": "B01_OKRD", "y": -3.37, "area": 19.8, "label": [61.47, -16.21], "poly": [[56.13, -18.3], [56.13, -19.5], [62.87, -19.5], [62.87, -14.13], [60.08, -14.13], [60.07, -18.3]] }, { "no": "0-3", "name": "Utility entry", "usage": "service", "storey": "B01_OKRD", "y": -3.27, "area": 26.5, "label": [17.5, -24.46], "poly": [[14.13, -26.42], [20.87, -26.42], [20.87, -22.5], [14.13, -22.5]] }, { "no": "0-4", "name": "Water / gas", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 26.5, "label": [24.5, -24.46], "poly": [[21.12, -26.42], [27.87, -26.42], [27.87, -22.5], [21.13, -22.5]] }, { "no": "0-5", "name": "Heating plant", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 54, "label": [35, -24.46], "poly": [[28.12, -26.42], [41.87, -26.42], [41.87, -22.5], [28.13, -22.5]] }, { "no": "0-6", "name": "Main switchboard", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 26.5, "label": [45.5, -24.46], "poly": [[42.12, -26.42], [48.87, -26.42], [48.87, -22.5], [42.13, -22.5]] }, { "no": "0-8", "name": "Storage 2", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 26.5, "label": [59.5, -24.46], "poly": [[56.12, -26.42], [62.87, -26.42], [62.87, -22.5], [56.13, -22.5]] }, { "no": "0-7", "name": "Storage 1", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 26.5, "label": [52.5, -24.46], "poly": [[49.12, -26.42], [55.87, -26.42], [55.87, -22.5], [49.13, -22.5]] }, { "no": "0-2", "name": "Cleaning store", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 10.3, "label": [16.11, -21], "poly": [[14.13, -22.3], [18.1, -22.3], [18.1, -19.7], [14.13, -19.7]] }, { "no": "0-1", "name": "Corridor", "usage": "circulation", "storey": "B01_OKRD", "y": -3.37, "area": 105, "label": [38.5, -21], "poly": [[18.3, -19.7], [18.3, -22.3], [58.7, -22.3], [58.7, -19.7]] }, { "no": "0-9", "name": "Fire alarm panel", "usage": "service", "storey": "B01_OKRD", "y": -3.37, "area": 10.3, "label": [60.89, -21], "poly": [[58.9, -22.3], [62.87, -22.3], [62.87, -19.7], [58.9, -19.7]] }, { "no": "2-26", "name": "Stair", "usage": "circulation", "storey": "E01_OKRD", "y": 3.75, "area": 11.7, "label": [61.48, -16.21], "poly": [[60.08, -14.13], [60.08, -18.29], [62.87, -18.29], [62.87, -14.13]] }, { "no": "2-24", "name": "WC", "usage": "wet", "storey": "E01_OKRD", "y": 3.9, "area": 9.8, "label": [54.12, -16.86], "poly": [[50.48, -15.48], [50.48, -17.32], [52.27, -17.32], [52.28, -16.48], [52.37, -16.47], [52.38, -17.32], [54.03, -17.32], [54.04, -17.24], [54.1, -17.23], [54.11, -17.32], [55.58, -17.33], [55.59, -17.52], [55.87, -17.52], [55.87, -16.44], [54.08, -16.44], [54.07, -16.37], [55.87, -16.36], [55.87, -15.48], [54.11, -15.48], [54.1, -15.57], [54.04, -15.56], [54.03, -15.47]] }, { "no": "2-23", "name": "WC", "usage": "wet", "storey": "E01_OKRD", "y": 3.9, "area": 9.8, "label": [54.12, -18.19], "poly": [[50.48, -17.73], [50.48, -19.57], [54.03, -19.57], [54.05, -19.48], [54.11, -19.49], [54.11, -19.57], [55.87, -19.57], [55.87, -18.69], [54.08, -18.69], [54.07, -18.62], [55.87, -18.61], [55.87, -17.53], [55.59, -17.53], [55.58, -17.72], [54.11, -17.73], [54.1, -17.82], [54.04, -17.81], [54.03, -17.73], [52.38, -17.73], [52.36, -18.57], [52.28, -18.57], [52.27, -17.73]] }, { "no": "2-2", "name": "Meeting room 2", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 21.3, "label": [9.82, -14.75], "poly": [[7.12, -16.72], [12.52, -16.72], [12.52, -12.78], [7.13, -12.78]] }, { "no": "2-20", "name": "Group office 16", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37.4, "label": [10.53, -9.88], "poly": [[7.13, -7.13], [7.13, -12.63], [13.92, -12.63], [13.92, -7.13]] }, { "no": "2-19", "name": "Group office 15", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37.7, "label": [17.5, -9.88], "poly": [[14.08, -7.13], [14.08, -12.63], [20.92, -12.63], [20.92, -7.13]] }, { "no": "2-18", "name": "Group office 14", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37.7, "label": [24.5, -9.88], "poly": [[21.08, -7.13], [21.08, -12.63], [27.92, -12.63], [27.92, -7.13]] }, { "no": "2-17", "name": "Seminar room", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 76.2, "label": [35, -9.88], "poly": [[28.08, -7.13], [28.08, -12.63], [41.92, -12.63], [41.92, -7.13]] }, { "no": "2-16", "name": "Seminar room", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37.7, "label": [45.5, -9.88], "poly": [[42.08, -7.13], [42.08, -12.63], [48.92, -12.63], [48.92, -7.13]] }, { "no": "2-13", "name": "Group office 12", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37.5, "label": [66.47, -9.88], "poly": [[63.06, -7.13], [63.06, -12.63], [69.87, -12.63], [69.87, -7.13]] }, { "no": "2-14", "name": "Group office 13", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37.6, "label": [59.49, -9.88], "poly": [[56.08, -7.13], [56.08, -12.63], [62.91, -12.63], [62.91, -7.13]] }, { "no": "2-10", "name": "Group office 11", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 36.7, "label": [66.48, -23.77], "poly": [[63.08, -26.47], [69.87, -26.47], [69.87, -21.08], [63.08, -21.08]] }, { "no": "2-9", "name": "Group office 10", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37, "label": [59.5, -23.77], "poly": [[56.08, -21.08], [56.08, -26.47], [62.92, -26.47], [62.92, -21.08]] }, { "no": "2-8", "name": "Group office 9", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37, "label": [52.5, -23.77], "poly": [[49.08, -21.08], [49.08, -26.47], [55.92, -26.47], [55.92, -21.08]] }, { "no": "2-7", "name": "Open workspace", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 112.6, "label": [38.5, -23.77], "poly": [[28.08, -21.08], [28.08, -26.47], [48.92, -26.47], [48.92, -21.08]] }, { "no": "2-3", "name": "Meeting room 1", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 21.9, "label": [9.82, -18.9], "poly": [[7.12, -20.92], [12.52, -20.92], [12.52, -16.88], [7.13, -16.88]] }, { "no": "2-5", "name": "Group office 8", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 37, "label": [17.5, -23.78], "poly": [[14.08, -21.08], [14.08, -26.47], [20.92, -26.47], [20.92, -21.08]] }, { "no": "2-4", "name": "Group office 7", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 36.7, "label": [10.53, -23.78], "poly": [[7.13, -21.08], [7.13, -26.47], [13.92, -26.47], [13.92, -21.08]] }, { "no": "2-12", "name": "Meeting room 4", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 21.3, "label": [67.17, -14.75], "poly": [[64.48, -16.72], [69.87, -16.72], [69.87, -12.78], [64.48, -12.78]] }, { "no": "2-11", "name": "Meeting room 3", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 21.9, "label": [67.17, -18.9], "poly": [[64.48, -20.92], [69.87, -20.92], [69.87, -16.88], [64.48, -16.88]] }, { "no": "2-6", "name": "Lounge 1", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 38, "label": [24.5, -23.7], "poly": [[21.08, -20.93], [21.08, -26.47], [27.92, -26.47], [27.92, -20.93]] }, { "no": "2-1", "name": "Corridor", "usage": "circulation", "storey": "E01_OKRD", "y": 3.75, "area": 73.6, "label": [42, -16.8], "poly": [[35.13, -14.13], [35.13, -19.47], [48.87, -19.47], [48.87, -14.13]] }, { "no": "2-15", "name": "Lounge 2", "usage": "work", "storey": "E01_OKRD", "y": 3.9, "area": 38.7, "label": [52.5, -9.95], "poly": [[49.08, -7.13], [49.08, -12.78], [55.92, -12.78], [55.92, -7.13]] }, { "no": "2-25", "name": "Stair", "usage": "circulation", "storey": "E01_OKRD", "y": 3.75, "area": 11.7, "label": [15.53, -16.21], "poly": [[14.13, -14.13], [14.13, -18.29], [16.92, -18.29], [16.92, -14.13]] }, { "no": "2-21", "name": "WC", "usage": "wet", "storey": "E01_OKRD", "y": 3.9, "area": 9.8, "label": [22.88, -16.74], "poly": [[21.13, -17.16], [22.93, -17.17], [22.92, -17.24], [21.13, -17.24], [21.13, -18.12], [22.89, -18.12], [22.9, -18.03], [22.96, -18.04], [22.97, -18.12], [26.52, -18.12], [26.52, -16.28], [24.73, -16.28], [24.72, -17.12], [24.64, -17.12], [24.62, -16.28], [22.97, -16.28], [22.96, -16.36], [22.9, -16.37], [22.89, -16.28], [21.42, -16.27], [21.41, -16.08], [21.13, -16.08]] }, { "no": "2-22", "name": "WC", "usage": "wet", "storey": "E01_OKRD", "y": 3.9, "area": 9.8, "label": [23.83, -15.05], "poly": [[21.13, -14.03], [21.13, -14.91], [22.93, -14.92], [22.92, -14.99], [21.13, -14.99], [21.13, -16.07], [21.41, -16.07], [21.42, -15.88], [22.89, -15.87], [22.9, -15.78], [22.96, -15.79], [22.97, -15.87], [24.62, -15.87], [24.64, -15.11], [24.72, -15.12], [24.73, -15.87], [26.52, -15.87], [26.52, -14.03], [22.97, -14.02], [22.96, -14.11], [22.9, -14.12], [22.89, -14.03]] }, { "no": "300", "name": "Lift", "usage": "circulation", "storey": "E00_OKRD", "y": -3.37, "area": 5.1, "label": [18.13, -16.81], "poly": [[17.13, -15.53], [17.13, -18.1], [19.12, -18.1], [19.12, -15.53]] }] };
const BEATS = [{"p":0,"k":"Site","h":"One building. One shared model.","c":"Start with the model exported from your BIM software. The geometry and original element references remain connected.","e":"Source IFC","d":"DigitalHub public reference · sample snapshot","issue":"","mode":"site"},{"p":0.08333333333333333,"k":"Cutaway","h":"Open the building, not another file.","c":"Lift the view into the upper floor and inspect rooms, walls and doors in their original context.","e":"Model geometry","d":"Read-only cutaway","issue":"","mode":"cutaway"},{"p":0.16666666666666666,"k":"Levels","h":"Understand the model by level.","c":"Separate the three source levels visually. Every element keeps its source identity; this does not edit the IFC.","e":"Storeys","d":"Visual separation of source levels","issue":"","mode":"levels"},{"p":0.25,"k":"Plan","h":"Read the plan from the same model.","c":"Rotate to an orthographic plan. Spatial labels and cut geometry are derived from the source model, not an unrelated drawing.","e":"Floor plan","d":"Upper floor · reference view","issue":"","mode":"plan"},{"p":0.3333333333333333,"k":"Section","h":"See relationships through the building.","c":"Cut a vertical section to inspect circulation and the relationship between levels.","e":"Section","d":"Model-derived section","issue":"","mode":"section"},{"p":0.4166666666666667,"k":"Find","h":"Locate missing information.","c":"A rule flags escape-route doors with no recorded fire-resistance rating. Inspect the affected elements before making a decision.","e":"Fire rating","d":"Source review snapshot","issue":"fire-doors","mode":"finding"},{"p":0.5,"k":"Clarify","h":"Ask for the information you need.","c":"A missing fire rating is not a licence to invent one. Record a clarification and request the approved value from the responsible specialist.","e":"Architect review","d":"No safety value is inferred","issue":"fire-doors","mode":"decision"},{"p":0.5833333333333334,"k":"Check","h":"Inspect the adjoining stair walls.","c":"Review the wall findings in the same model. Keep the original references and the evidence attached to each issue.","e":"Wall properties","d":"Source review snapshot","issue":"stair-walls","mode":"finding"},{"p":0.6666666666666666,"k":"Compare","h":"Compare equivalent doors.","c":"A door lacks its type reference. Compare the source property with the matching doors before proposing a correction.","e":"Door reference","d":"Existing peer property","issue":"door-reference","mode":"finding"},{"p":0.75,"k":"Preview","h":"Preview the proposed correction.","c":"The sample suggests the type reference from matching doors. The architect can accept the proposal or ask for clarification; scrolling does not approve it.","e":"Before → proposed","d":"Missing reference → DL - 1000 x 2000","issue":"door-reference","mode":"decision"},{"p":0.8333333333333334,"k":"Re-check","h":"Verify the revised model.","c":"After the architect applies a supported correction in the application, run the same rule again. A new review must establish whether the finding is resolved.","e":"Verification gate","d":"A real re-check requires a revised IFC","issue":"door-reference","mode":"verify"},{"p":0.9166666666666666,"k":"Handoff","h":"Keep the decision with its source.","c":"Review the example journal, then exchange issues and element references using BCF. The original model remains unchanged in this website demonstration.","e":"Review handoff","d":"Example session journal · BCF in the app","issue":"","mode":"handoff"},{"p":1,"k":"Next","h":"Bring your own project.","c":"Try the browser IFC preflight, or request a guided demonstration of the complete review, correction and BCF workflow.","e":"Next step","d":"Authorised IFC or a public sample","issue":"","mode":"next"}];
const POSES = [
    [0, 35, 73, 1.04, 0, 0, 0], [.09, 15, 68, 1.12, 0, 0, 0], [.18, -30, 58, .93, 0, .16, 0], [.27, -40, 72, 1.26, 0, -.04, 0], [.36, -52, 65, 1.16, 0, -.05, 0], [.45, -68, 74, 1.42, 0, -.15, 0], [.54, 10, 75, 1.42, 0, .13, 0], [.63, 32, 63, 1.44, 0, .12, 0], [.72, 68, 59, 1.08, -.10, 0, 0], [.81, 30, 62, 1.13, 0, 0, 0], [.90, 0, 2, 1.06, 0, 0, 0], [1, 0, .2, 1.02, 0, 0, 0]
];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v) => { let t = clamp(v); return t * t * (3 - 2 * t); };
function key(p, a, b, c, d) { return ease((p - a) / (b - a)) * (1 - ease((p - c) / (d - c))); }
function pose(p) { let i = 0; while (i < POSES.length - 2 && p > POSES[i + 1][0])
    i++; let a = POSES[i], b = POSES[i + 1], t = ease((p - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * t); }
function nearest(p) { let i = 0; while (i < BEATS.length - 1 && p >= (BEATS[i].p + BEATS[i + 1].p) / 2)
    i++; return i; }
function Savings({ emailTo }) { return React.createElement("div", { className: "prfilm-saving release-estimate" },
    React.createElement("div", null,
        React.createElement("p", { className: "prfilm-estimate-meta" }, "THE VALUE OF TIME"),
        React.createElement("h2", { className: "prfilm-question-title" }, "More time for design"),
        React.createElement("p", { className: "prfilm-question-hint" }, "Adjust your assumptions and save the estimate in one step.")),
    React.createElement("div", { className: "release-form" },
        React.createElement("iframe", { title: "Planriva review savings estimate", src: "https://tally.so/embed/aOx4GX?hideTitle=1&transparentBackground=1&alignLeft=1", loading: "lazy", width: "100%", height: "1040", style: { border: 0, display: "block" } }),
        React.createElement("a", { className: "prfilm-text-action", href: "https://tally.so/r/aOx4GX", target: "_blank", rel: "noopener noreferrer" }, "Open estimate in a separate tab"))); }
export default function PlanrivaWebsiteFilm({ style, modelFile = "", contactEmail = "dokarpov@gmail.com", inspect = -1 }) {
    const staticRenderer = useIsStaticRenderer(), test = inspect >= 0, initial = test ? BEATS[Math.min(BEATS.length - 1, Math.max(0, Math.round(inspect)))].p : 0;
    const root = React.useRef(null), track = React.useRef(null), stage = React.useRef(null), canvas = React.useRef(null), annotation = React.useRef(null), leader = React.useRef(null), dims = React.useRef(null), target = React.useRef(initial), live = React.useRef(initial), [p, P] = React.useState(initial), [status, S] = React.useState("loading"), [retry, R] = React.useState(0), [reduced, RM] = React.useState(false), [data, D] = React.useState(null);
    const [fatal, F] = React.useState(""), [pickedInfo, PI] = React.useState("");
    const [journal,setJournal]=React.useState({});
    const modelReady=React.useRef(false), chapter=React.useRef(nearest(initial));
    const showChapter=React.useCallback(q=>{const idx=nearest(q);if(chapter.current!==idx){chapter.current=idx;P(q);PI("");}},[]);
    const sampleDecisions={"fire-doors":"Clarification requested","stair-walls":"Clarification requested","door-reference":"Reference proposal accepted — illustrative"};
    const record=(id,decision)=>setJournal(old=>({...old,[id]:{decision,time:new Date().toISOString()}}));
    const downloadJournal=(sample=false)=>{const items=sample?sampleDecisions:journal;const rows=[["mode","issue","property","source_guids","decision","recorded_at"],...DH.issues.filter(i=>items[i.id]).map(i=>[sample?"illustrative walkthrough":"session decision",i.id,i.property,i.focus.join(" "),sample?items[i.id]:items[i.id].decision,sample?"":items[i.id].time])];const csv=rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\r\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=sample?"planriva-illustrative-review-journal.csv":"planriva-session-review-journal.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);};
    const inspection = React.useRef({ turn: 0, version: 0 });
    React.useEffect(() => { const m = window.matchMedia("(prefers-reduced-motion: reduce)"); const upd = () => RM(m.matches && !staticRenderer); upd(); m.addEventListener("change", upd); return () => m.removeEventListener("change", upd); }, [staticRenderer]);
    const [estimate, SE] = React.useState(inspect === BEATS.length), progress = React.useRef(inspect === BEATS.length ? 1.12 : initial), inEstimate = React.useRef(inspect === BEATS.length), [hint, H] = React.useState(true);
    const advance=React.useCallback(next=>{const q=clamp(next);progress.current=q;target.current=q;if(!modelReady.current){if(stage.current)stage.current.style.setProperty("--story-progress",String(q));showChapter(q);}},[showChapter]);
    const goTo = React.useCallback((idx) => { const t = track.current, s = stage.current; if (!t || !s)
        return; const d = Math.max(0, t.getBoundingClientRect().height - s.getBoundingClientRect().height), delta = t.getBoundingClientRect().top + BEATS[Math.min(BEATS.length - 1, Math.max(0, idx))].p * d; let parent = t.parentElement; while (parent && parent !== document.body) {
        const style = window.getComputedStyle(parent);
        if (/auto|scroll/.test(style.overflowY) && parent.scrollHeight > parent.clientHeight + 8) {
            const r = parent.getBoundingClientRect();
            parent.scrollBy({ top: delta - r.top - parent.clientTop, behavior: reduced ? "auto" : "smooth" });
            return;
        }
        parent = parent.parentElement;
    } window.scrollBy({ top: delta, behavior: reduced ? "auto" : "smooth" }); }, [reduced]);
    React.useEffect(() => { if (test) {
        progress.current = initial;
        target.current = initial;
        live.current = initial;
        chapter.current=nearest(initial);P(initial);
        inEstimate.current = inspect === BEATS.length;
        SE(inspect === BEATS.length);
    } }, [test, initial, inspect]);
    React.useEffect(() => { if (test || staticRenderer || !track.current)
        return; let raf = 0; const sync = () => { raf = 0; const t = track.current, s = stage.current; if (!t || !s)
        return; const r = t.getBoundingClientRect(), h = s.getBoundingClientRect().height; let top = 0, par = t.parentElement; while (par && par !== document.body) {
        const css = window.getComputedStyle(par);
        if (/auto|scroll/.test(css.overflowY) && par.scrollHeight > par.clientHeight + 8) {
            top = par.getBoundingClientRect().top + par.clientTop;
            break;
        }
        par = par.parentElement;
    } const range = Math.max(1, r.height - h); advance((top - r.top) / range); }; const onScroll = () => { if (!raf)
        raf = requestAnimationFrame(sync); }; window.addEventListener("scroll", onScroll, { passive: true }); document.addEventListener("scroll", onScroll, true); window.addEventListener("resize", onScroll); sync(); return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("scroll", onScroll, true); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); }; }, [test, staticRenderer, advance]);
    React.useEffect(() => {
        let disposed = false, frame = 0, cleanup = () => { }, timer = 0;
        const loadAbort=new AbortController();
        modelReady.current=false;S("loading");
        F("");
        D(null);
        const boot = async () => {
            try {
                await nextPaint();
                if (disposed) return;
                const [T, L] = await Promise.all([import("three"), import("three/addons/loaders/GLTFLoader.js")]);
                if (disposed || !canvas.current)
                    return;
                const host = canvas.current, renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
                renderer.setClearColor(0xf0f0f1, 0);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 810 ? 1.25 : 1.75));
                renderer.outputColorSpace = T.SRGBColorSpace;
                renderer.localClippingEnabled = true;
                renderer.domElement.style.cssText = "display:block;width:100%;height:100%;outline:none";
                host.appendChild(renderer.domElement);
                cleanup = () => { renderer.dispose(); renderer.domElement.remove(); };
                const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, .1, 1500), cut = new T.Plane(new T.Vector3(0, -1, 0), 1000), lower = new T.Plane(new T.Vector3(0, 1, 0), 1000), sectionPlane = new T.Plane(new T.Vector3(0,0,-1),1000), planes = [cut, lower, sectionPlane];
                scene.add(new T.HemisphereLight(0xffffff, 0xc8c8c8, 2.2));
                const sun = new T.DirectionalLight(0xffffff, 1.8);
                sun.position.set(-65, 80, 40);
                scene.add(sun);
                const file = typeof modelFile === "string" && modelFile ? modelFile : SOURCE_GL, ref = file.match(/^data:framer\/asset-reference,([^?]+)/), url = ref ? "https://framerusercontent.com/assets/" + ref[1] : file;
                const gltf = await loadBuilding(new L.GLTFLoader(),url,loadAbort.signal);
                if (disposed) {
                    renderer.dispose();
                    renderer.domElement.remove();
                    return;
                }
                const source = gltf.scene;
                source.updateMatrixWorld(true);
                scene.add(source);
                const context = new Set(DH.context), frameSet = new Set(DH.frame), frameBox = new T.Box3(), byGuid = new Map(), records = [];
                const material = (color, transparent = false, opacity = 1) => new T.MeshLambertMaterial({ color, side: T.DoubleSide, clippingPlanes: planes, transparent, opacity, depthWrite: !transparent });
                const muted = material("#e8e8e8"), focusMat = material("#cb4c43"), relatedMat = material("#edb6b0"), glassMat = material("#c6c6c8", true, .55), contextMat = material("#dedee0"), palette = new Map();
                function baseMat(name, original) { const n = name.toLowerCase(), c = /fenster|window|glas/.test(n) ? "#d1d1d3" : /tür|door|holz/.test(n) ? "#e6e6e7" : /stütze|column|beton|stb|wand|wall/.test(n) ? "#f1f1f2" : /dach|roof/.test(n) ? "#e2e2e3" : /decke|slab|boden/.test(n) ? "#e7e7e8" : /treppe|stair/.test(n) ? "#d8d8d9" : "#efeff0"; if (/glas|glazing/.test(n) || original?.transparent && original?.opacity < .7)
                    return glassMat; if (!palette.has(c))
                    palette.set(c, material(c)); return palette.get(c); }
                const edgePos = [], tmp = new T.Vector3(), cutPos = [], floorEdgePositions=DH.storeys.map(()=>[]);
                const planY = Number(DH.storeys[2][1]) + 1.2, baseY = Number(DH.storeys[2][1]) - .12;
                source.traverse((o) => {
                    if (!o.isMesh || !o.geometry?.attributes?.position)
                        return;
                    let n = o, guid = "";
                    while (n && !guid) {
                        if (/^[0-9A-Za-z_$]{22}$/.test(n.name))
                            guid = n.name;
                        n = n.parent;
                    }
                    if (!guid)
                        return;
                    const parent = o.userData?.ifcName ? o : o.parent;
                    const name = parent?.userData?.ifcName || guid, isContext = context.has(guid);
                    if (!o.geometry.attributes.normal)
                        o.geometry.computeVertexNormals();
                    const box = new T.Box3().setFromObject(o);
                    if (frameSet.has(guid))
                        frameBox.union(box);
                    let rec = byGuid.get(guid);
                    if (!rec) {
                        rec = { box: new T.Box3(), parts: [], name, guid };
                        byGuid.set(guid, rec);
                    }
                    rec.box.union(box);
                    const home = isContext ? contextMat : baseMat(name, o.material);
                    o.material = home;
                    const part={mesh:o,guid,name,home,box,isContext,originalPosition:o.position.clone(),sourceMatrix:o.matrixWorld.clone(),floor:0,localY:o.parent.worldToLocal(new T.Vector3(0,1,0)).sub(o.parent.worldToLocal(new T.Vector3(0,0,0)))};
                    records.push(part);
                    rec.parts.push(part);

                });
                for(const r of records){const bottom=byGuid.get(r.guid).box.min.y;for(let n=0;n<DH.storeys.length;n++)if(bottom>=DH.storeys[n][1]-.35)r.floor=n;}
                if (frameBox.isEmpty())
                    throw Error("DigitalHub frame GUIDs missing");
                const issueFrames = new Map();
                for (const i of DH.issues) {
                    const present = i.focus.filter((g) => byGuid.has(g));
                    if (present.length !== i.focus.length)
                        throw Error("Missing DigitalHub issue geometry: " + i.id);
                    const first = byGuid.get(present[0]).box.getCenter(new T.Vector3()), near = present.filter((g) => byGuid.get(g).box.getCenter(new T.Vector3()).distanceTo(first) < 15), box = new T.Box3();
                    near.forEach((g) => box.union(byGuid.get(g).box));
                    issueFrames.set(i.id, { box, focus: near });
                }
                const lineGeo = new T.BufferGeometry();
                lineGeo.setAttribute("position", new T.Float32BufferAttribute([], 3));
                const lineMat = new T.LineBasicMaterial({ color: 0x68696c, transparent: true, opacity: .44, clippingPlanes: planes, depthWrite: false }), edges = new T.LineSegments(lineGeo, lineMat);
                scene.add(edges);
                const levelLines=floorEdgePositions.map(()=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute([],3));const l=new T.LineSegments(g,lineMat);l.visible=false;scene.add(l);return l;});
                const cutGeo = new T.BufferGeometry();
                cutGeo.setAttribute("position", new T.Float32BufferAttribute([], 3));
                const cutLines = new T.LineSegments(cutGeo, new T.LineBasicMaterial({ color: 0x48494c, depthTest: false, transparent: true, opacity: .95 }));
                cutLines.visible = false;
                cutLines.renderOrder = 5;
                scene.add(cutLines);
                const size = frameBox.getSize(new T.Vector3()), center = frameBox.getCenter(new T.Vector3()), fit = (az) => Math.abs(size.x * Math.cos(az)) + Math.abs(size.z * Math.sin(az));
                const whole={x:center.x,y:center.y,z:center.z,az:-.65,el:.58,w:fit(-.65)*1.25,h:size.y*2.35,cut:frameBox.max.y+2,low:frameBox.min.y-2,section:frameBox.max.z+2,ex:0};
                const view=(id,az,el,margin)=>{const f=issueFrames.get(id),c=f.box.getCenter(new T.Vector3()),s=f.box.getSize(new T.Vector3());return {...whole,x:c.x,y:c.y,z:c.z,az,el,w:Math.max(11,Math.max(s.x,s.z,s.y*1.35)*margin),h:Math.max(7,s.y*2),cut:Math.min(planY+4,Math.max(c.y+1.6,f.box.max.y+.05)),low:c.y-4.5};};
                const plan={...whole,az:0,el:Math.PI/2-.0001,w:size.x*1.12,h:size.z*1.22,cut:planY,low:baseY};
                const open={...whole,az:-.45,el:.72,cut:Math.min(frameBox.max.y-.15,planY+1.3),w:fit(-.45)*1.17};
                const levels={...whole,az:-.35,el:.52,ex:5,cut:frameBox.max.y+8,low:frameBox.min.y-8,h:(size.y+12)*1.8,w:fit(-.35)*1.25};
                const cross={...whole,az:0,el:.04,section:center.z,w:size.x*1.15,h:size.y*1.5};
                const cams=[whole,open,levels,plan,cross,view("fire-doors",-.35,.82,2.5),view("fire-doors",.38,.72,2.5),view("stair-walls",-.32,.91,2.3),view("door-reference",.52,.62,3.8),view("door-reference",.3,.95,3.4),view("door-reference",.3,.82,3.4),{...whole,az:.18,el:.48,w:fit(.18)*1.18},whole];
                const keys=BEATS.map(b=>b.issue),mix=(a,b,t)=>a+(b-a)*t;
                let w=0,h=0,last=-1,applied=-1,current=target.current,lastExplosion=NaN;
                const resize = () => { w = host.clientWidth; h = host.clientHeight; renderer.setSize(Math.max(1, w), Math.max(1, h), false); last = -1; };
                const ro = new ResizeObserver(resize);
                ro.observe(host);
                resize();
                function paint(idx) { if (idx === applied)
                    return; applied = idx; const key = keys[idx], issue = DH.issues.find((i) => i.id === key), focus = new Set(key === "*" ? DH.issues.flatMap((i) => i.focus) : issue?.focus || []), related = new Set(issue?.all || []); for (const r of records) {
                    r.mesh.visible = r.box.getSize(new T.Vector3()).length() < 100 && (!r.isContext || idx === 0 || idx === 12);
                    r.mesh.material = focus.has(r.guid) ? focusMat : related.has(r.guid) ? relatedMat : issue && !r.isContext ? muted : r.home;
                } lineMat.opacity = idx === 3 || idx === 4 ? .68 : .44; cutLines.visible = idx === 3; }
                const ray = new T.Raycaster(), pointer = new T.Vector2();
                let down = null;
                const hit = (e) => { if (inEstimate.current)
                    return; const r = renderer.domElement.getBoundingClientRect(); pointer.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(pointer, camera); const a = ray.intersectObjects(records.filter(r => r.mesh.visible).map(r => r.mesh), false).find((x) => planes.every(p => p.distanceToPoint(x.point) >= -.0001)); if (a) {
                    const r = records.find(r => r.mesh === a.object);
                    if (r)
                        PI(r.name);
                } };
                const press = (e) => { down = { x: e.clientX, y: e.clientY }; }, release = (e) => { if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8)
                    hit(e); down = null; };
                renderer.domElement.addEventListener("pointerdown", press);
                renderer.domElement.addEventListener("pointerup", release);
                function render() {
                    if (disposed)
                        return;
                    const g = target.current;
                    current = reduced ? g : current + (g - current) * .13;
                    if (Math.abs(g - current) < .0006)
                        current = g;
                    live.current=current;if(stage.current)stage.current.style.setProperty("--story-progress",String(current));showChapter(current);
                    if (w > 1 && h > 1 && current !== last) {
                        let j = 0;
                        while (j < cams.length - 2 && current > BEATS[j + 1].p)
                            j++;
                        const a = cams[j], b = cams[j + 1], t = ease(clamp((current - BEATS[j].p) / (BEATS[j + 1].p - BEATS[j].p))), c = {};
                        for (const k of Object.keys(a))
                            c[k] = mix(a[k], b[k], t);
                        const idx = nearest(current), aspect = w / h, portraitPlan = w < 600 ? key(current,BEATS[2].p,BEATS[3].p,BEATS[3].p,BEATS[4].p) : 0;
                        const planWidth = size.z * 1.14, planHeight = size.x * 1.14;
                        c.az = mix(c.az, Math.PI / 2, portraitPlan);
                        c.w = mix(c.w, planWidth, portraitPlan);
                        c.h = mix(c.h, planHeight, portraitPlan);
                        const ext = Math.max(c.w, c.h * aspect) * (w < 450 ? 1.02 : 1);
                        camera.left = -ext / 2;
                        camera.right = ext / 2;
                        camera.top = ext / aspect / 2;
                        camera.bottom = -ext / aspect / 2;
                        camera.position.set(c.x + 220 * Math.cos(c.el) * Math.sin(c.az), c.y + 220 * Math.sin(c.el), c.z + 220 * Math.cos(c.el) * Math.cos(c.az));
                        camera.up.set(0, 1, 0);
                        if (c.el > 1.5)
                            camera.up.set(-Math.sin(c.az), 0, -Math.cos(c.az));
                        camera.lookAt(c.x, c.y, c.z);
                        camera.updateProjectionMatrix();
                        camera.updateMatrixWorld(true);
                        cut.constant = c.cut;
                         lower.constant = -c.low;
                         sectionPlane.constant=c.section;
                         const exploding=Math.abs(c.ex)>.001;
                         if(lastExplosion!==c.ex){for(const r of records){const shift=(r.floor-(DH.storeys.length-1)/2)*c.ex;r.mesh.position.copy(r.originalPosition).addScaledVector(r.localY,shift);}lastExplosion=c.ex;}
                         edges.visible=!exploding;levelLines.forEach((l,i)=>{l.position.y=(i-(DH.storeys.length-1)/2)*c.ex;l.visible=exploding;});
                        paint(idx);
                        cutLines.visible = idx === 3 && Math.abs(c.cut - planY) < .025;
                        const node = annotation.current, path = leader.current, measure = dims.current, issue = DH.issues.find((d) => d.id === keys[idx]);
                        if (node && path) {
                            if (issue) {
                                const f = issueFrames.get(issue.id), v = f.box.getCenter(new T.Vector3()).project(camera), x = (v.x + 1) * w / 2, y = (1 - v.y) * h / 2, nw = node.offsetWidth || 130, nh = node.offsetHeight || 48, px = Math.max(8, Math.min(w - nw - 8, x + 22)), py = Math.max(8, Math.min(h - nh - 8, y - nh - 12));
                                node.style.left = px + "px";
                                node.style.top = py + "px";
                                node.style.visibility = "visible";
                                path.setAttribute("d", "M" + x + " " + y + " L" + px + " " + (py + nh / 2));
                                path.style.opacity = "1";
                            }
                            else {
                                node.style.visibility = "hidden";
                                path.style.opacity = "0";
                            }
                        }
                        if (measure) {
                            const show = idx === 3 && Math.abs(c.cut - planY) < .025;
                            measure.style.opacity = show ? "1" : "0";
                            if (show) {
                                const spaces = DH.spaces.filter((s) => s.storey === DH.storeys[2][0] && s.area >= 8);
                                const placed = [];
                                measure.querySelectorAll("text").forEach((el, i) => { const s = spaces[i], v = new T.Vector3(s.label[0], planY - .01, s.label[1]).project(camera), x = (v.x + 1) * w / 2, y = (1 - v.y) * h / 2, txt = w < 600 ? s.no : s.name; el.textContent = txt; const fs = w < 600 ? 8 : 9; el.style.fontSize = fs + "px"; const ww = el.getComputedTextLength() + 2; const ok = x > ww / 2 + 5 && x < w - ww / 2 - 5 && y > 32 && y < h - 15 && !placed.some(a => Math.abs(a.x - x) < (a.w + ww) / 2 + 4 && Math.abs(a.y - y) < fs + 3); el.setAttribute("x", String(x)); el.setAttribute("y", String(y)); el.setAttribute("font-size", String(fs)); el.style.opacity = ok ? "1" : "0"; if (ok)
                                    placed.push({ x, y, w: ww }); });
                            }
                        }
                        renderer.render(scene, camera);
                        last = current;
                    }
                    frame = requestAnimationFrame(render);
                }
                cleanup = () => { ro.disconnect(); renderer.domElement.removeEventListener("pointerdown", press); renderer.domElement.removeEventListener("pointerup", release); scene.traverse((o) => o.geometry?.dispose()); [...palette.values(), muted, focusMat, relatedMat, glassMat, contextMat, lineMat, cutLines.material].forEach(m => m.dispose()); renderer.dispose(); renderer.domElement.remove(); };
                D({ count: DH.elements, group: DH.issues[0].focus.length, dim: "6 doors", selection: "DigitalHub", width: (size.x * 1000).toFixed(0), depth: (size.z * 1000).toFixed(0), glazing: 0 });
                clearTimeout(timer);
                modelReady.current=true;render();
                S("ready");
                // The exact same source geometry is visible before expensive linework is built.
                await nextPaint();
                let batchStart=performance.now();
                for (const part of records) {
                    if (disposed) return;
                    const {mesh:o,box,isContext}=part;
                    const buildDetail=()=>{if (!isContext && box.getSize(new T.Vector3()).length() < 100) {
                        const edges = new T.EdgesGeometry(o.geometry, 38), a = edges.attributes.position;
                        for (let i = 0; i < a.count; i++) {
                            tmp.fromBufferAttribute(a, i).applyMatrix4(part.sourceMatrix);
                            edgePos.push(tmp.x, tmp.y, tmp.z);floorEdgePositions[part.floor].push(tmp.x,tmp.y,tmp.z);
                        }
                        edges.dispose();
                        if (box.min.y > planY || box.max.y < planY) return;
                        const pos = o.geometry.attributes.position, ix = o.geometry.index, verts = [new T.Vector3(), new T.Vector3(), new T.Vector3()], count = ix ? ix.count : pos.count;
                        for (let k = 0; k < count; k += 3) {
                            for (let j = 0; j < 3; j++)
                                verts[j].fromBufferAttribute(pos, ix ? ix.getX(k + j) : k + j).applyMatrix4(part.sourceMatrix);
                            let pts = [];
                            for (let j = 0; j < 3; j++) {
                                const a = verts[j], b = verts[(j + 1) % 3];
                                if ((a.y < planY && b.y >= planY) || (b.y < planY && a.y >= planY)) {
                                    const f = (planY - a.y) / (b.y - a.y);
                                    pts.push([a.x + (b.x - a.x) * f, planY - .002, a.z + (b.z - a.z) * f]);
                                }
                            }
                            if (pts.length === 2)
                                cutPos.push(...pts[0], ...pts[1]);
                        }
                    }};
                    buildDetail();
                    if(performance.now()-batchStart>=8){await new Promise(resolve=>setTimeout(resolve,0));batchStart=performance.now();}
                }
                if(disposed)return;
                lineGeo.setAttribute("position", new T.Float32BufferAttribute(edgePos,3));
                cutGeo.setAttribute("position", new T.Float32BufferAttribute(cutPos,3));
                lineGeo.computeBoundingSphere();cutGeo.computeBoundingSphere();levelLines.forEach((l,i)=>{l.geometry.setAttribute("position",new T.Float32BufferAttribute(floorEdgePositions[i],3));l.geometry.computeBoundingSphere();});last=-1;
            }
            catch (e) {
                if (!disposed) {
                    clearTimeout(timer);
                    cleanup();
                    modelReady.current=false;S("error");
                    F("DigitalHub could not load: " + String(e).slice(0, 160));
                }
            }
        };
        timer = window.setTimeout(() => { if (!disposed) {
            S("error");
            F("The interactive model is taking longer to load. The static preview remains available.");
        } }, 25000);
        boot();
        return () => { modelReady.current=false;disposed = true; loadAbort.abort(); clearTimeout(timer); cancelAnimationFrame(frame); cleanup(); };
    }, [staticRenderer, modelFile, retry, reduced, test]);
    const index=nearest(p),beat=BEATS[index],issue=DH.issues.find(i=>i.id===beat.issue),selectedDecision=issue&&journal[issue.id],count=Object.keys(journal).length,mail = "mailto:" + contactEmail + "?subject=" + encodeURIComponent("Planriva demo"), fallback = status !== "ready";
    React.useEffect(()=>{const rail=stage.current?.querySelector(".prfilm-chapters"),active=rail?.querySelector("[aria-current=step]");if(rail&&active&&rail.scrollWidth>rail.clientWidth){rail.scrollTo({left:Math.max(0,active.offsetLeft+active.offsetWidth/2-rail.clientWidth/2),behavior:reduced?"auto":"smooth"});}},[index,reduced]);
    return React.createElement("div", { ref: root, className: "prfilm", "data-inspect": test, style: { ...style, width: "100%" }, "aria-label": "Planriva architectural experience" },
        React.createElement("style", null, `
.prfilm{--ink:#202124;--muted:#626469;--paper:#f7f7f8;--accent:#c34b42;background:var(--paper);color:var(--ink);font-family:Manrope,-apple-system,BlinkMacSystemFont,Arial,sans-serif;font-size:15px;line-height:1.45;container-type:inline-size;width:100%;min-width:0}
.prfilm *{box-sizing:border-box}.prfilm :is(h1,h2,h3,p){margin:0}.prfilm button,.prfilm input{font:inherit;color:inherit}.prfilm a{color:inherit;text-decoration:none}.prfilm button{border:0;cursor:pointer;background:transparent}.prfilm :is(a,button,input):focus-visible{outline:2px solid #626469;outline-offset:3px}
.prfilm-track{position:relative;height:1060svh;min-width:0}.prfilm-stage{position:sticky;top:0;height:100svh;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:12px;padding:18px 28px 20px;isolation:isolate;background:var(--paper)}
.prfilm[data-inspect=true] .prfilm-track{height:100svh}.prfilm[data-inspect=true] .prfilm-stage{position:relative}
.prfilm-header{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0}.prfilm-logo{font-size:27px;font-weight:600;letter-spacing:-.045em;line-height:1}.prfilm-primary{display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:var(--ink)!important;color:white!important;border-radius:9px;padding:9px 16px;font-size:13px;font-weight:600;line-height:1.2;white-space:nowrap;transition:opacity .2s,transform .15s}.prfilm-primary:active{transform:scale(.97)}
.prfilm-story{min-width:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:18px}
.prfilm-visual{min-width:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:7px;overflow:hidden}
.prfilm-artwork{position:relative;min-width:0;min-height:0;overflow:hidden;isolation:isolate;background:#f3f3f4;border-radius:14px}
.prfilm-viewport,.prfilm-canvas{position:absolute;inset:0;min-height:0;min-width:0;overflow:hidden}.prfilm-canvas{opacity:0;transition:opacity .4s}.prfilm-canvas[data-ready=true]{opacity:1}.prfilm-canvas canvas{position:absolute;inset:0;display:block;touch-action:pan-y}.prfilm-annotations{position:absolute;inset:0;z-index:2;width:100%;height:100%;pointer-events:none;overflow:hidden}.prfilm-annotations text{font-size:10px;font-family:inherit}
.prfilm-model-note{position:absolute;z-index:3;visibility:hidden;display:grid;gap:2px;max-width:170px;padding:8px 11px;background:#fff;border-radius:8px;box-shadow:0 3px 16px #0000000e;pointer-events:none;font-size:12px;line-height:1.35}.prfilm-model-note strong{color:var(--accent);font-weight:600}.prfilm-model-note small{color:var(--muted);font-size:11px}
.prfilm-loading{position:absolute;inset:0;display:grid;place-items:center;padding:0;text-align:center;color:var(--muted);font-size:12px}.prfilm-preview{width:100%;height:100%;object-fit:contain;display:block}.prfilm-loading-caption{position:absolute;bottom:8px;left:8px;right:8px;padding:4px 8px;background:#f7f7f8e8;line-height:1.35}
.prfilm-plan-caption{position:absolute;inset:12px 14px auto;display:flex;justify-content:space-between;gap:10px;z-index:3;color:var(--muted);font-size:11px;pointer-events:none}.prfilm-plan-caption strong{font-weight:550;color:var(--ink)}
.prfilm-record{display:flex;gap:8px 20px;flex-wrap:wrap;justify-content:center;align-items:baseline;color:var(--muted);font-size:12px;line-height:1.4;padding:0 3px}.prfilm-record strong{color:var(--ink);font-weight:600}
.prfilm-copy-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(155px,23%);gap:20px;align-items:end;min-width:0}
.prfilm-copy{min-width:0;max-width:850px}.prfilm-copy h1,.prfilm-copy h2{font-size:clamp(34px,4.7cqw,68px);font-weight:550;letter-spacing:-.045em;line-height:1.05;text-wrap:balance;max-width:100%}.prfilm-copy p{font-size:15px;color:var(--muted);max-width:680px;margin-top:8px;line-height:1.4;text-wrap:pretty}
.prfilm-reveal{overflow:hidden;padding-bottom:.12em;margin-bottom:-.12em!important}.prfilm-reveal>span{display:block;animation:prfilm-type-in .75s cubic-bezier(.16,1,.3,1) both}.prfilm-copy p{animation:prfilm-caption-in .5s .14s both}
@keyframes prfilm-type-in{0%{transform:translateY(100%);opacity:.2}100%{transform:translateY(0);opacity:1}}
@keyframes prfilm-caption-in{from{transform:translateY(9px);opacity:0}to{transform:translateY(0);opacity:1}}
.prfilm-evidence{min-width:0;display:grid;gap:3px;font-size:12px;color:var(--muted);line-height:1.35;overflow-wrap:anywhere;text-align:right}.prfilm-evidence strong{font-size:13px;color:var(--ink);font-weight:600}.prfilm-evidence small{font-size:11px}.prfilm-evidence button,.prfilm-evidence a{text-decoration:underline;font-size:12px;padding:4px 0}
.prfilm-nav{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:14px;min-width:0}.prfilm-nav button{min-height:44px;padding:7px 12px;font-size:13px;font-weight:550;border-radius:8px;white-space:nowrap;touch-action:manipulation}.prfilm-nav button:first-child{background:#e8e8ea}.prfilm-nav button:disabled{opacity:.42;cursor:default}.prfilm-nav button:last-child{background:var(--ink);color:#fff}.prfilm-progress{min-width:0;display:grid;gap:5px;text-align:center;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}.prfilm-progress i{height:2px;background:#d9d9db;position:relative;display:block;overflow:hidden}.prfilm-progress i b{display:block;background:var(--ink);height:100%;transition:width .25s ease}
.prfilm-estimate-layer{position:relative;min-height:100svh;background:#fff;padding:clamp(28px,6cqw,86px);display:flex;flex-direction:column;justify-content:center;gap:22px;scroll-margin-top:0}.prfilm-estimate-layer .prfilm-back{align-self:flex-start;text-decoration:underline;text-underline-offset:4px;font-size:14px;min-height:44px;padding:0}
.prfilm-saving{max-width:1050px;width:100%;margin:auto;min-width:0}.prfilm-estimate-meta{display:flex;justify-content:space-between;align-items:center;gap:12px;color:var(--muted);font-size:11px;font-weight:550;letter-spacing:.04em}.prfilm-estimate-line{height:2px;background:#e4e4e6;margin:11px 0 24px}.prfilm-estimate-line i{display:block;height:100%;background:var(--ink);transition:width .4s ease}
.prfilm-question{display:block;animation:prfilm-caption-in .4s both;min-width:0}.prfilm-question-title{font-size:clamp(35px,5.4cqw,78px);font-weight:550;letter-spacing:-.045em;line-height:1.08;max-width:900px;text-wrap:pretty}.prfilm-question-hint{margin-top:12px!important;font-size:15px;color:var(--muted);max-width:640px;line-height:1.45;text-wrap:pretty}
.prfilm-answer{display:flex;align-items:baseline;gap:16px;margin:26px 0 8px;min-width:0;flex-wrap:wrap}.prfilm-answer input{font-family:inherit;font-weight:500;letter-spacing:-.045em;font-size:clamp(66px,12cqw,150px);line-height:1.1;width:clamp(96px,28cqw,300px);min-width:0;background:transparent;border:0;border-radius:0;padding:0;appearance:textfield;-moz-appearance:textfield;outline:none;font-variant-numeric:tabular-nums}.prfilm-answer input:focus-visible{outline:none;box-shadow:0 2px 0 #626469}.prfilm-answer input::-webkit-inner-spin-button,.prfilm-answer input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.prfilm-answer span{font-size:clamp(20px,3cqw,34px);color:var(--muted);letter-spacing:-.02em}
.prfilm-number-adjust{display:flex;gap:6px;margin-left:auto;align-items:center}.prfilm-number-adjust button{width:44px;height:44px;min-width:44px;font-size:25px;border-radius:8px;background:#efeff1;touch-action:manipulation}.prfilm-number-adjust button:active{background:#dedee0}.prfilm-answer-hint{font-size:12px;color:var(--muted);margin:0 0 18px!important}.prfilm-question-actions{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:16px}
.prfilm-next-text{margin-left:auto;background:var(--ink)!important;color:white!important;border-radius:9px;min-height:48px;display:inline-flex;align-items:center;justify-content:center;gap:14px;padding:10px 18px;font-size:15px;font-weight:550;touch-action:manipulation}.prfilm-next-text[aria-disabled=true]{opacity:.55}.prfilm-next-text span{font-size:20px}.prfilm-text-action{min-height:44px;display:inline-flex;align-items:center;text-decoration:underline!important;text-underline-offset:4px;font-size:13px;font-weight:550;padding:4px 0}.prfilm-input-error{font-size:13px;color:#a52e27;margin-top:10px!important}
.prfilm-result-number{font-size:clamp(55px,12cqw,155px);line-height:1.12;letter-spacing:-.05em;font-weight:550;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;margin:12px 0}.prfilm-result-title{font-size:clamp(28px,4.5cqw,60px);letter-spacing:-.035em;font-weight:550;line-height:1.12;text-wrap:pretty}.prfilm-result-scene>.prfilm-text-action{margin-right:20px;margin-top:12px}
.prfilm-report-email{display:grid;gap:12px;max-width:540px;margin:12px 0}.prfilm-report-email label{display:grid;gap:5px;font-size:13px;font-weight:550}.prfilm-report-email input:not([type=checkbox]){min-height:44px;width:100%;min-width:0;background:#efeff1;border:0;border-radius:8px;padding:10px;font-size:16px}.prfilm-report-email .prfilm-check{display:flex;align-items:center;gap:9px}.prfilm-report-email small{color:var(--muted);font-size:12px}.prfilm-report-email .prfilm-next-text{justify-self:start;margin:0}
.prfilm-sr{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
@container(max-width:809px){
 .prfilm-stage{padding:12px 16px max(14px,env(safe-area-inset-bottom));gap:10px;grid-template-rows:auto minmax(0,1fr) auto}
 .prfilm-logo{font-size:24px}.prfilm-header .prfilm-primary{min-height:44px;padding:8px 13px;font-size:12px}
 .prfilm-story{display:flex;flex-direction:column;justify-content:center;gap:15px;overflow:hidden}
 .prfilm-visual{display:flex;flex-direction:column;flex:0 1 auto;min-height:0;gap:6px}
 .prfilm-artwork{flex:0 1 auto;aspect-ratio:1.14;height:min(49svh,430px);width:100%;max-height:49svh;border-radius:12px}
 .prfilm-stage[data-scene="10"] .prfilm-artwork,.prfilm-stage[data-scene="11"] .prfilm-artwork{aspect-ratio:1;height:min(50svh,450px);max-height:50svh}
 .prfilm-plan-caption{inset:9px 10px auto;font-size:10px}
 .prfilm-copy-row{display:block;flex:0 0 auto}
 .prfilm-copy h1,.prfilm-copy h2{font-size:clamp(29px,8.1cqw,42px);line-height:1.08;letter-spacing:-.035em}
 .prfilm-copy p{font-size:14px;line-height:1.4;margin-top:7px}
 .prfilm-evidence{display:flex;flex-wrap:wrap;gap:4px 8px;text-align:left;margin-top:9px;font-size:11px}.prfilm-evidence strong{font-size:11px}.prfilm-evidence small{font-size:10px}
 .prfilm-model-note{font-size:11px;padding:6px 8px;max-width:125px}.prfilm-model-note small{font-size:10px}
 .prfilm-record{justify-content:flex-start;font-size:10px;gap:2px 8px;line-height:1.3}
 .prfilm-nav{gap:9px}.prfilm-nav button{padding:7px 10px;font-size:12px;min-height:44px}
 .prfilm-estimate-layer{padding:24px 20px 36px;gap:14px;justify-content:flex-start}.prfilm-saving{margin:0 auto}
 .prfilm-question-title{font-size:clamp(32px,9cqw,48px)}
 .prfilm-answer{gap:9px;margin:22px 0 8px}.prfilm-answer input{width:clamp(93px,34cqw,150px);font-size:clamp(66px,18cqw,100px)}.prfilm-answer span{font-size:20px}.prfilm-number-adjust{gap:3px}.prfilm-number-adjust button{width:44px;height:44px}
 .prfilm-question-actions{gap:8px}.prfilm-next-text{font-size:14px;min-height:46px}.prfilm-result-number{font-size:clamp(52px,15cqw,100px)}
}
@media(max-height:650px){.prfilm-stage{gap:8px}.prfilm-story{gap:10px}.prfilm-artwork{height:min(38svh,250px);max-height:38svh}.prfilm-stage[data-scene="10"] .prfilm-artwork,.prfilm-stage[data-scene="11"] .prfilm-artwork{max-height:38svh}.prfilm-copy h1,.prfilm-copy h2{font-size:clamp(26px,7cqw,54px)}.prfilm-copy p{font-size:13px}.prfilm-evidence{margin-top:5px}.prfilm-estimate-layer{padding-top:12px}.prfilm-question-title{font-size:clamp(28px,8cqw,56px)}.prfilm-estimate-line{margin-bottom:16px}.prfilm-answer{margin-top:12px}}
@media(prefers-reduced-motion:reduce){.prfilm *{animation:none!important;transition:none!important}}
.prfilm-head-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}.prfilm-demo-link{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 11px;font-size:13px;font-weight:600;white-space:nowrap}.prfilm-demo-link:focus-visible{outline:2px solid #626469;outline-offset:3px}planriva-ifc-demo{display:block;scroll-margin-top:12px}.ifc-unavailable{max-width:900px;margin:0 auto;padding:32px 20px;line-height:1.5}.ifc-unavailable a{text-decoration:underline}@container(max-width:420px){.prfilm-head-actions{gap:4px}.prfilm-header .prfilm-primary{padding:8px 9px}.prfilm-demo-link{padding:8px 6px;font-size:12px}}.release-estimate{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(24px,5vw,70px);align-items:start}.release-form{min-width:0}.release-form iframe{width:100%;height:1040px}.release-estimate .prfilm-question-title{margin-top:14px}.prfilm-estimate-layer{min-height:100svh;height:auto;justify-content:flex-start}@container(max-width:809px){.release-estimate{grid-template-columns:1fr;gap:18px}}


.prfilm-stage{--story-progress:0}.prfilm-story{gap:10px}.prfilm-copy-row{grid-template-columns:minmax(0,1fr) minmax(245px,32%);align-items:start;gap:22px}.prfilm-copy h1,.prfilm-copy h2{font-size:clamp(28px,3.6cqw,52px)}.prfilm-copy p{margin-top:5px}.prfilm-reveal>span,.prfilm-copy p{animation:none}
.prfilm-inspector{min-width:0;display:grid;gap:5px;border-left:1px solid #d5d5d8;padding-left:14px;font-size:12px;line-height:1.35}.prfilm-inspector strong{font-size:13px;font-weight:650}.prfilm-inspector small{color:var(--muted);overflow-wrap:anywhere}.prfilm-inspector .issue-status{color:var(--accent);font-weight:600}.prfilm-inspector .decision-status{color:var(--ink);font-weight:600}.prfilm-decisions{display:flex;flex-wrap:wrap;gap:5px}.prfilm-decisions button,.prfilm-inspector button{border:1px solid #c5c5c8;border-radius:6px;min-height:44px;padding:5px 9px;font-size:11px;text-align:left}.prfilm-decisions button[aria-pressed=true]{background:var(--ink);color:white;border-color:var(--ink)}.prfilm-inspector button:disabled{opacity:.5;cursor:default}.prfilm-nav{display:flex;flex-direction:column;align-items:stretch;gap:4px}.prfilm-chapters{display:flex;gap:0;justify-content:space-between;align-items:center;min-width:0}.prfilm-chapters button{font-size:11px;padding:0 6px;min-height:44px;border-radius:0;color:var(--muted);background:transparent!important;flex:0 1 auto;white-space:nowrap}.prfilm-chapters button[aria-current=step]{color:var(--ink);font-weight:650;text-decoration:underline;text-underline-offset:4px}.prfilm-progress{text-align:left;display:flex;align-items:center;gap:10px}.prfilm-progress i{flex:1}.prfilm-progress i b{width:calc(var(--story-progress)*100%);transition:none}.prfilm-progress span{white-space:nowrap}.prfilm-export-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.prfilm-export-actions .prfilm-primary{white-space:normal}.prfilm-model-note{z-index:3}
@media(max-width:809px){.prfilm-stage{padding:10px 12px max(10px,env(safe-area-inset-bottom));gap:7px}.prfilm-story{display:grid;grid-template-rows:minmax(0,1fr) auto;overflow:visible;gap:8px}.prfilm-visual{display:flex;min-height:0;flex:1}.prfilm-artwork,.prfilm-stage[data-scene="10"] .prfilm-artwork,.prfilm-stage[data-scene="11"] .prfilm-artwork{flex:1 1 auto;height:auto;max-height:none;min-height:0;aspect-ratio:auto}.prfilm-copy-row{display:grid;grid-template-columns:1fr;gap:7px}.prfilm-copy h1,.prfilm-copy h2{font-size:clamp(23px,6.6cqw,35px);line-height:1.08}.prfilm-copy p{font-size:12px;line-height:1.35;margin-top:3px}.prfilm-inspector{border-left:0;border-top:1px solid #d5d5d8;padding:5px 0 0;gap:3px;font-size:11px}.prfilm-inspector strong{font-size:12px}.prfilm-inspector small{font-size:10px}.prfilm-decisions button,.prfilm-inspector button{font-size:11px;min-height:44px}.prfilm-chapters{justify-content:flex-start;overflow-x:auto;scrollbar-width:none;gap:8px}.prfilm-chapters button{min-height:44px;font-size:11px;flex-shrink:0}.prfilm-progress{font-size:10px}.prfilm-evidence{margin-top:0}.prfilm-record{font-size:10px}}
.prfilm-example{display:grid;gap:2px;background:#ededee;border-radius:6px;padding:6px 9px}.prfilm-example b{font-size:11px;font-weight:650}.prfilm-example span{font-size:12px}.prfilm-chapters{position:relative}
@media(min-width:810px){.prfilm-artwork,.prfilm-stage[data-scene="10"] .prfilm-artwork,.prfilm-stage[data-scene="11"] .prfilm-artwork{height:auto;max-height:none;aspect-ratio:auto}}
@media(max-height:550px){.prfilm-copy h1,.prfilm-copy h2{font-size:clamp(21px,5cqw,34px)}.prfilm-stage{gap:4px}.prfilm-story{gap:4px}.prfilm-inspector{gap:2px}.prfilm-copy p{font-size:11px}.prfilm-example{padding:3px 6px}}
`),
        (!test || inspect !== BEATS.length) && React.createElement("div", { ref: track, className: "prfilm-track" },
            React.createElement("div", { ref: stage, className: "prfilm-stage", "data-scene": index },
                React.createElement("header", { className: "prfilm-header" },
                    React.createElement("a", { className: "prfilm-logo", href: "/planriva-site/" }, "planriva"),
                    React.createElement("div", { className: "prfilm-head-actions" }, React.createElement("a", { href: "#try-ifc", className: "prfilm-primary" }, "Try your IFC"), React.createElement("a", { href: "https://tally.so/r/e5AaBo", className: "prfilm-demo-link", target: "_blank", rel: "noopener noreferrer" }, "Demo"))),
                React.createElement("div", { className: "prfilm-story" },
                    React.createElement("div", { className: "prfilm-visual" },
                        React.createElement("div", { className: "prfilm-artwork" },
                            ["plan","section"].includes(beat.mode) && React.createElement("div",{className:"prfilm-plan-caption"},React.createElement("strong",null,beat.mode==="plan"?"Floor plan":"Section"),React.createElement("span",null,"Source-derived reference")),
                            React.createElement("div", { className: "prfilm-viewport" },
                                fallback && React.createElement("div", { className: "prfilm-loading", role: "status" }, React.createElement("img",{className:"prfilm-preview",src:PREVIEW_URL,alt:"DigitalHub reference model preview",width:960,height:600,fetchPriority:"high"}),React.createElement("span",{className:"prfilm-loading-caption"},status==="error"?"Static preview · interactive model unavailable; scroll to read the walkthrough":"Static preview · preparing interactive model")),
                                React.createElement("div", { ref: canvas, className: "prfilm-canvas", "data-ready": status === "ready" },
                                    React.createElement("svg", { className: "prfilm-annotations", "aria-hidden": "true" },
                                        React.createElement("path", { ref: leader, fill: "none", stroke: "#626469", strokeWidth: "1", opacity: "0" }),
                                        React.createElement("g", { ref: dims, opacity: "0" }, DH.spaces.filter((s) => s.storey === DH.storeys[2][0] && s.area >= 8).map((s, i) => React.createElement("text", { key: i, "data-space": i, textAnchor: "middle", fill: "#54565a" }, s.name)))),
                                    React.createElement("div",{ref:annotation,className:"prfilm-model-note","aria-hidden":"true"},issue?React.createElement(React.Fragment,null,React.createElement("strong",null,issue.title),React.createElement("small",null,issue.value)):null)))),
                        beat.mode === "handoff" && !fallback && React.createElement("div", { className: "prfilm-record" },
                            React.createElement("strong", null, "Review package"),
                            React.createElement("span", null, count+" recorded session decisions"),
                            React.createElement("span", null, "Source unchanged"))),
                    React.createElement("div", { className: "prfilm-copy-row" },
                        React.createElement("div", { className: "prfilm-copy", key: index },
                            index === 0 ? React.createElement("h1", { className: "prfilm-reveal" },
                                React.createElement("span", null, beat.h)) : React.createElement("h2", { className: "prfilm-reveal" },
                                React.createElement("span", null, beat.h)),
                            React.createElement("p", null, beat.c)),
                        issue ? React.createElement("aside",{className:"prfilm-inspector","aria-label":"Source issue evidence"},
                            React.createElement("strong",null,issue.title),
                            React.createElement("small",null,issue.property+" · "+issue.found),
                            React.createElement("span",{className:"issue-status"},"Source value: "+issue.value),
                            beat.mode==="decision"&&React.createElement("span",null,issue.id==="door-reference"?"Proposed: DL - 1000 x 2000 (matching peers)":"Request the approved rating; do not infer it."),
                            beat.mode==="verify"&&React.createElement("small",null,"No revised file checked here. Source finding remains open."),
                            selectedDecision&&React.createElement("span",{className:"decision-status"},"Session: "+selectedDecision.decision),
                            beat.mode==="decision"&&React.createElement("div",{className:"prfilm-decisions"},...(issue.id==="door-reference"?["Accept proposal","Clarify","Dismiss"]:["Clarify","Dismiss"]).map(d=>React.createElement("button",{key:d,type:"button","aria-pressed":selectedDecision?.decision===d,onClick:()=>record(issue.id,d)},d))),
                            (beat.mode==="decision"||beat.mode==="finding"&&issue.id==="stair-walls")&&React.createElement("div",{className:"prfilm-example"},React.createElement("b",null,"Illustrated decision"),React.createElement("span",null,sampleDecisions[issue.id])),
                            beat.mode==="verify"&&React.createElement("div",{className:"prfilm-example"},React.createElement("b",null,"Example after approved edit"),React.createElement("span",null,"Reference: DL - 1000 x 2000"),React.createElement("small",null,"Expected property check only · not an executed IFC validation")),
                            React.createElement("small",null,"Reference-model snapshot · no live rule run")
                        ):beat.mode==="handoff"?React.createElement("aside",{className:"prfilm-inspector","aria-label":"Review handoff"},
                            React.createElement("strong",null,"Illustrated review package"),
                            React.createElement("small",null,"Door rating → clarification · Stair walls → clarification · Door reference → proposal accepted"),
                            React.createElement("button",{type:"button",onClick:()=>downloadJournal(true)},"Download illustrated journal (CSV)"),
                            count>0&&React.createElement("button",{type:"button",onClick:()=>downloadJournal(false)},"Download "+count+" session decisions (CSV)"),
                            React.createElement("small",null,"BCF / corrected IFC export is demonstrated in the application, not generated by this website.")
                        ):beat.mode==="next"?React.createElement("div",{className:"prfilm-export-actions"},React.createElement("a",{href:"#try-ifc",className:"prfilm-primary"},"Try your IFC"),React.createElement("a",{href:"https://tally.so/r/e5AaBo",className:"prfilm-demo-link"},"Request a demo")):React.createElement("div",{className:"prfilm-evidence"},
                            React.createElement("strong",null,pickedInfo?"Selected element":beat.e),
                            React.createElement("span",null,pickedInfo||beat.d),
                            status==="error"&&React.createElement("button",{onClick:()=>R(x=>x+1)},"Retry model")))),
                React.createElement("nav",{className:"prfilm-nav","aria-label":"Scroll chapters"},
                    React.createElement("div",{className:"prfilm-progress"},React.createElement("span",null,String(index+1).padStart(2,"0")+" / "+BEATS.length+" · Scroll to explore"),React.createElement("i",null,React.createElement("b",null))),
                    React.createElement("div",{className:"prfilm-chapters"},...BEATS.map((b,i)=>React.createElement("button",{key:b.k,type:"button","aria-current":index===i?"step":undefined,onClick:()=>goTo(i)},b.k)))))),
        !test && React.createElement("planriva-ifc-demo", { id: "try-ifc" }, React.createElement("div", {className:"ifc-unavailable"}, React.createElement("h2",null,"Try your IFC model"), React.createElement("p",null,"Open a public example or choose your IFC file. The interactive preview loads when you reach this section."), React.createElement("button",{type:"button","data-load-ifc":true,className:"prfilm-primary"},"Open IFC preview"), React.createElement("a",{href:"https://tally.so/r/e5AaBo"},"Request a demonstration"))),
        (test && inspect === BEATS.length) && React.createElement("section", { className: "prfilm-estimate-layer", id: "planriva-estimate" },
            React.createElement("button", { className: "prfilm-back", type: "button", onClick: () => goTo(BEATS.length-1) }, "Back to model"),
            React.createElement(Savings, { emailTo: contactEmail })));
}
import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")).render(React.createElement(PlanrivaWebsiteFilm, null));

// Do not download the IFC engine or public samples while the hero is loading.
let trialPromise;
function initTrial(){
 if(trialPromise)return trialPromise;
 trialPromise=import("./try-ifc.mjs").catch(e=>{trialPromise=null;console.warn("IFC preview could not initialize",e);const p=document.querySelector(".ifc-unavailable p");if(p)p.textContent="The IFC preview is unavailable in this browser. You can still request a demonstration.";});
 return trialPromise;
}
const trialMount=new MutationObserver(()=>{const el=document.getElementById("try-ifc");if(!el)return;trialMount.disconnect();
 if("IntersectionObserver" in window){const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){obs.disconnect();initTrial();}},{rootMargin:"0px",threshold:0.01});obs.observe(el);}
 el.addEventListener("click",e=>{if(e.target.closest?.("[data-load-ifc]"))initTrial();});
});
trialMount.observe(document.getElementById("root"),{childList:true,subtree:true});
