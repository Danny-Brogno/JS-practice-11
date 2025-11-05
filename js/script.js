'use strict';

function addImageToGallery() {
  let value = $("#input-value").val();
  if (value) {
    let imageContainer = $('.image-container');
    imageContainer.append(`<img src="${value}" alt="image-here">`);
    $("#input-value").val('');
  } else {
    alert('Please enter an image URL.');
  }
}

// ----------------------------

/* INIT */
function init () {
  $(".btn-add").click(addImageToGallery);
};

$(document).ready(init);