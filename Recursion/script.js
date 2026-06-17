


const pov = function (num, n) {
    if (n === 1) {
        return num;
    } else{
        return num * pov(num, n-1)
    }
}

let res = pov(10, 3);
console.log(res)


let statistic = {
    js: [{
        name: 'Max',
        progress: 100
    }, {
        name: 'Ivan',
        progress: 55
    }],
    html: {
        basic: [{
            name: 'Petro',
            progress: 77
        }, {
            name: 'Carl',
            progress: 90
        }],

        pro: [{
            name: 'Lara',
            progress: 95
        }]
    },
    react:{
        react1:{
            react11: [{
                name: 'Lara',
                progress: 95
            }],
            react12: [{
                name: 'Lara',
                progress: 95
            }],
            react13: {
                react131:  [{
                    name: 'Lara',
                    progress: 95
                }],
                react132:  [{
                    name: 'Lara',
                    progress: 95
                }],
            }
        }
    }
}

let getAVG = (statistic) => {
    if(Array.isArray(statistic)) {
        let total = 0;
        statistic.forEach(item => {
            total += item.progress;
        });
        return [total, statistic.length];

    }else{
        let totalArr = [0, 0]
        for(let el of Object.values(statistic)) {
            const subData = getAVG(el);
            totalArr[0] += subData[0];
            totalArr[1] += subData[1];
        }
        return totalArr;
    }
}

let res2 = getAVG(statistic)
console.log(res2[0], res2[1]);