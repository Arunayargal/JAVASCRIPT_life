# CRUD on HTML Elements

-CREATE:
    -createElement():
        -It will create an element/node
        -Syntx : let node = document.CreateElement("nodename")

    -InnerText/InnerHTML:
        -It will add text content into a node.
        -syntax: node.innerText=""
        -Syntax: node.innerHTML="";
    -AppendChild()/append():
        -It will push the nodes into the dom Tree
        -appendChild will push only one node at a time
        -synatx: parentnode.appendChild(node);
        -append will push a string/nod/multiple nodes at a time
        -syntax : parentnode.append(string/node/nodes):

    
-READ:
    -DOM Selectors
-UPADTE:
    -content Update:
        -InnerText / innerHTML
    -node update:
        -replaceChild():
            -It will replace the old node with new node.
            -syntax : parent.replaceChild(newnode,oldnode);
        
-DELETE
    -removeChild():
        -It will remove node from the DOM tree
        -syntax : parentnode.removeChild(node)
    -remove():
        -It will remove node from the DOM Tree
        -syntax : node.remove()


# CRUD on HTML Attributes.

# CRUD on CSS Properties.