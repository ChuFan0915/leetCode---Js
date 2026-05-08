// Question:
// 给定一个数组 nums，编写一个函数将所有 0 移动到数组的末尾，同时保持非零元素的相对顺序。
// 请注意 ，必须在不复制数组的情况下原地对数组进行操作。
// 示例 1:
// 输入: nums = [0,1,0,3,12]
// 输出: [1,3,12,0,0]
function moveZeros(arr){
    // 我们先来尝试比较暴力的解法
    // 先统计有几次0出现
    let count=0
    for(let i=0;i<arr.length;i++){
        if(arr[i]==0){
            count++
        }
    }
    // 过滤掉0
    const newarr=arr.filter(i=>i!==0)
    // 再遍历这个次数
    for(let j=0;j<count;j++){
        newarr.push(0)
    }
    return newarr
}