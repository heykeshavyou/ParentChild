let Members = [];
let MainDiv = document.getElementById("Main");
let i = 1;
function CreateMember(ParentId) {
  let newMember = {};
  if (ParentId == null) {
    let Parents = Members.filter((x) => x.ParentId == null);
    newMember.Id = i++;
    newMember.Check = false;
    newMember.NameId = Members.length + 1;
    newMember.Name = `Parent ${Parents.length + 1}`;
    newMember.ParentId = null;
    Members.push(newMember);
  } else {
    let Parent = Members.find((x) => x.Id == ParentId);
    let Children = Members.filter((x) => x.ParentId == ParentId);
    newMember.Id = i++;
    newMember.Check = false;
    newMember.NameId = Children.length + 1;
    newMember.Name = `Child ${Parent.Id}.${Children.length + 1}`;
    newMember.ParentId = ParentId;
    Members.push(newMember);
  }
  PopulateDiv();
}
function PopulateDiv() {
  MainDiv.innerHTML = "";
  Members.forEach((item, index) => {
    if (item.ParentId == null) {
      MainDiv.innerHTML += HtmlMaker(item);
    }
  });
}
function HtmlMaker(item) {
  let Children = Members.filter((x) => x.ParentId == item.Id);
  let childhtml = "";
  if (Children.length > 0) {
    Children.forEach((item, index) => {
      childhtml += HtmlMaker(item);
    });
  }
  let style = item.Check ? "#2bafff" : "white";
  return `<div>
              <div class="flex"> 
                <div onclick="Check(${item.Id})" id="${item.Id}" style="background:${style}"   type='checkbox' class="check" ></div>
                <label  onmousedown="CreateDelete(event,${item.Id})" >${item.Name}</label>
              </div>
              <div style="margin-left:25px">${childhtml}</div>
          </div>`;
}
function CreateDelete(e, id) {
  if (e.button === 0) {
    CreateMember(id);
  } else if (e.button === 2) {
    DeleteMember(id);
    PopulateDiv();
  }
}
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});
function DeleteMember(id) {
  let Children = Members.filter((x) => x.ParentId == id);
  if (Children.length > 0) {
    Children.forEach((item, index) => {
      DeleteMember(item.Id);
    });
  }
  let index = Members.findIndex((x) => x.Id == id);
  Members.splice(index, 1);
}
function Check(id) {
  let element = Members.find((x) => x.Id == id);
  ChildrenCheck(id, !element.Check);
}
function ChildrenCheck(id, value) {
  let Children = Members.filter((x) => x.ParentId == id);
  if (Children.length > 0) {
    Children.forEach((item) => {
      ChildrenCheck(item.Id, value);
    });
  }
  let index = Members.findIndex((x) => x.Id == id);
  Members[index].Check = value;
  ColorDiv(id, value);
  ParentCheck(index);
}
function ColorDiv(id, value) {
  let element = document.getElementById(id);
  if (value) {
    element.style.backgroundColor = "#2bafff";
  } else {
    element.style.backgroundColor = "#fff";
  }
}
function ParentCheck(index) {
  let Parent = Members.find((x) => x.Id == Members[index].ParentId);
  if (Parent) {
    let thisParentChild = Members.filter((x) => x.ParentId == Parent.Id);
    let isAllCheck = true;
    thisParentChild.forEach((item) => {
      if (!item.Check) {
        isAllCheck = false;
      }
    });
    ColorDiv(Parent.Id, isAllCheck);
    let parentIndex = Members.findIndex((x) => x.Id == Parent.Id);
    Members[parentIndex].Check = isAllCheck;
    if (Parent.ParentId) {
      ParentCheck(parentIndex);
    }
  }
}
