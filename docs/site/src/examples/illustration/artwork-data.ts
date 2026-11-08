import {
  IllustrationGreeting, IllustrationWorking, IllustrationWalking, IllustrationCelebrating, IllustrationBox, IllustrationFile, IllustrationPresenting, IllustrationThinking, IllustrationComputer, IllustrationPlant, IllustrationTeam, IllustrationCalendar, IllustrationAnalytics, IllustrationCloud, IllustrationServer, IllustrationShield, IllustrationDocument, IllustrationIdea
} from "@hustradio/unitary-ui";

export const artwork = [
  { id:"greeting", name:"IllustrationGreeting", source:IllustrationGreeting, zh:"问候", en:"Greeting", group:"people", bounds:{"x":131.00059509277344,"y":232.49961853027344,"width":200.03782653808594,"height":625.049072265625} },
  { id:"working", name:"IllustrationWorking", source:IllustrationWorking, zh:"工作", en:"Working", group:"people", bounds:{"x":86.00025939941406,"y":395.4993896484375,"width":340.488037109375,"height":476.58203125} },
  { id:"walking", name:"IllustrationWalking", source:IllustrationWalking, zh:"出行", en:"On the move", group:"people", bounds:{"x":139.4993438720703,"y":294.49920654296875,"width":234.9651336669922,"height":558.9639282226562} },
  { id:"celebrating", name:"IllustrationCelebrating", source:IllustrationCelebrating, zh:"庆祝", en:"Celebrating", group:"people", bounds:{"x":96.00003051757812,"y":197.4990234375,"width":318.7880859375,"height":656.1319580078125} },
  { id:"box", name:"IllustrationBox", source:IllustrationBox, zh:"收纳箱", en:"Box", group:"work", bounds:{"x":51.025081634521484,"y":186,"width":922.1829833984375,"height":651.1680297851562} },
  { id:"file", name:"IllustrationFile", source:IllustrationFile, zh:"文件", en:"File", group:"work", bounds:{"x":143,"y":112,"width":738.0288696289062,"height":799.5521240234375} },
  { id:"presenting", name:"IllustrationPresenting", source:IllustrationPresenting, zh:"讲解", en:"Presenting", group:"people", bounds:{"x":104.99952697753906,"y":266.4998474121094,"width":300.00140380859375,"height":587.1099853515625} },
  { id:"thinking", name:"IllustrationThinking", source:IllustrationThinking, zh:"思考", en:"Thinking", group:"people", bounds:{"x":147.99974060058594,"y":179.99929809570312,"width":214.8677520751953,"height":675.712890625} },
  { id:"computer", name:"IllustrationComputer", source:IllustrationComputer, zh:"电脑", en:"Computer", group:"work", bounds:{"x":56,"y":124.01795196533203,"width":912,"height":775.22021484375} },
  { id:"plant", name:"IllustrationPlant", source:IllustrationPlant, zh:"盆栽", en:"Plant", group:"work", bounds:{"x":265.9999694824219,"y":91.9994888305664,"width":492.46533203125,"height":840.0595092773438} },
  { id:"team", name:"IllustrationTeam", source:IllustrationTeam, zh:"团队", en:"Team", group:"work", bounds:{"x":39.82151794433594,"y":67.24373626708984,"width":934.7929077148438,"height":905.116455078125} },
  { id:"calendar", name:"IllustrationCalendar", source:IllustrationCalendar, zh:"日历", en:"Calendar", group:"work", bounds:{"x":79.99989318847656,"y":131.0535430908203,"width":864,"height":762.7416381835938} },
  { id:"analytics", name:"IllustrationAnalytics", source:IllustrationAnalytics, zh:"数据分析", en:"Analytics", group:"system", bounds:{"x":111.99929809570312,"y":118.17188262939453,"width":799.8733520507812,"height":789.3792724609375} },
  { id:"cloud", name:"IllustrationCloud", source:IllustrationCloud, zh:"云端", en:"Cloud", group:"system", bounds:{"x":50,"y":117.1129379272461,"width":924.7062377929688,"height":788.4190063476562} },
  { id:"server", name:"IllustrationServer", source:IllustrationServer, zh:"服务器", en:"Server", group:"system", bounds:{"x":187.9982147216797,"y":61.99763488769531,"width":647.3452758789062,"height":899.7131958007812} },
  { id:"shield", name:"IllustrationShield", source:IllustrationShield, zh:"安全", en:"Security", group:"system", bounds:{"x":148.0003204345703,"y":64.0801773071289,"width":727.0844116210938,"height":897.201171875} },
  { id:"document", name:"IllustrationDocument", source:IllustrationDocument, zh:"文档", en:"Document", group:"work", bounds:{"x":92,"y":92,"width":840,"height":839.6849975585938} },
  { id:"idea", name:"IllustrationIdea", source:IllustrationIdea, zh:"灵感", en:"Idea", group:"work", bounds:{"x":221,"y":52,"width":582.8759765625,"height":920.4840087890625} },
] as const;
