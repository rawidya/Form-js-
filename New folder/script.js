//handling comments and statistics
        var foods = {};
        var total = 0;

        function showStats() {
            var statsDiv = document.getElementById("foodStats");
            
            if (total == 0) {
                statsDiv.innerHTML = '<div class="no-stats">No data yet. Add some favorite foods to see statistics!</div>';
               return;
            }
            
            statsDiv.innerHTML = '';
            
            for (var food in foods) {
                var count = foods[food];
                var percent = Math.round((count / total) * 100);
                
                var item = document.createElement('div');
                item.className = 'stat-item';
                item.innerHTML = '<div><span class="stat-food">' + food + '</span><span class="stat-count"> (' + count + ' people)</span></div><span class="stat-percentage">' + percent + '%</span>';
                
                statsDiv.appendChild(item);
            }
        }

        document.querySelector("form[name=commentform]").onsubmit = function(event) {
            event.preventDefault();
            
            const commentlist = document.getElementById("commentlist");
            const comment = document.getElementById("comment").value.trim();
            const from = document.getElementById("from").value.trim();
            
            if (!comment || !from) {
                alert("Please enter Name and Food!");
                return;
            }

            // Remove no comments message
            const noCommentsMsg = commentlist.querySelector('.no-comments');
            if (noCommentsMsg) {
                noCommentsMsg.remove();
            }

            // Add to statistics
            var foodLower = from.toLowerCase();
            if (foods[foodLower]) {
                foods[foodLower] = foods[foodLower] + 1;
            } else {
                foods[foodLower] = 1;
            }
            total = total + 1;
            showStats();

            const commentItem = document.createElement("div");
            commentItem.className = "comment-item";

            // Create spans for comment and from
            const commentSpan = document.createElement("span");
            commentSpan.textContent = comment;
            commentItem.appendChild(commentSpan);

            commentItem.appendChild(document.createTextNode(" - "));

            const fromSpan = document.createElement("span");
            fromSpan.textContent = from;
            commentItem.appendChild(fromSpan);

            // Edit button
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.style.backgroundColor = "blue";
            editBtn.style.color = "white";
            editBtn.style.marginLeft = "8px";
            commentItem.appendChild(editBtn);

            // Delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.style.backgroundColor = "red";
            deleteBtn.style.color = "white";
            deleteBtn.style.marginLeft = "8px";
            commentItem.appendChild(deleteBtn);

            commentlist.appendChild(commentItem);
            document.forms['commentform'].reset();

            var originalFood = foodLower;

            // Edit functionality (inline)
            editBtn.addEventListener("click", function() {
                if (editBtn.textContent === "Edit") {
                    // Replace spans with input fields
                    const commentInput = document.createElement("input");
                    commentInput.type = "text";
                    commentInput.value = commentSpan.textContent;

                    const fromInput = document.createElement("input");
                    fromInput.type = "text";
                    fromInput.value = fromSpan.textContent;

                    commentItem.insertBefore(commentInput, commentSpan);
                    commentItem.removeChild(commentSpan);

                    commentItem.insertBefore(fromInput, fromSpan);
                    commentItem.removeChild(fromSpan);

                    editBtn.textContent = "Update";

                    editBtn.onclick = function() {
                        
                        // Update statistics
                        var newFood = fromInput.value.toLowerCase();
                        foods[originalFood] = foods[originalFood] - 1;
                        if (foods[originalFood] == 0) {
                            delete foods[originalFood];
                        }
                        if (foods[newFood]) {
                            foods[newFood] = foods[newFood] + 1;
                        } else {
                            foods[newFood] = 1;
                        }
                        showStats();

                        // Update spans with new values
                        commentSpan.textContent = commentInput.value;
                        fromSpan.textContent = fromInput.value;

                        commentItem.insertBefore(commentSpan, commentInput);
                        commentItem.removeChild(commentInput);

                        commentItem.insertBefore(fromSpan, editBtn);
                        commentItem.removeChild(fromInput);

                        editBtn.textContent = "Edit";
                        editBtn.onclick = null;
                        originalFood = newFood;
                    };
                }
            });

            // Delete functionality
            deleteBtn.addEventListener("click", function() {
                if (confirm("Are you sure you want to delete this task?")) {
                    // Remove from statistics
                    foods[originalFood] = foods[originalFood] - 1;
                    if (foods[originalFood] == 0) {
                        delete foods[originalFood];
                    }
                    total = total - 1;
                    showStats();

                    commentItem.remove();

                    // Show no comments message if empty
                    if (commentlist.children.length == 0) {
                        const noCommentsMsg = document.createElement("div");
                        noCommentsMsg.className = "no-comments";
                        noCommentsMsg.textContent = "No favorite foods shared yet. Be the first!";
                        commentlist.appendChild(noCommentsMsg);
                    }
                }
            });
        };